import { buildClientSchema, getIntrospectionQuery, printSchema } from 'graphql';
import { fetch, Headers } from '@whatwg-node/fetch';
import { Endpoint } from './config.js';
import { parseEndpoint } from './utils.js';

export async function printSchemaFromEndpoint(endpoint: Endpoint): Promise<string> {
  const config = parseEndpoint(endpoint);

  // The request body is always JSON, so this replaces any caller-supplied content-type, whatever its casing.
  const headers = new Headers(config.headers);
  headers.set('Content-Type', 'application/json');

  const response = await fetch(config.url, {
    method: config.method,
    headers,
    body: JSON.stringify({
      query: getIntrospectionQuery().replace(/\s+/g, ' ').trim(),
    }),
  });

  const { data } = await response.json();

  const introspection = data;

  return printSchema(
    buildClientSchema(introspection, {
      assumeValid: true,
    }),
  );
}
