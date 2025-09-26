import { GraphQLClient } from "graphql-request";

const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || 'http://vitamino.local/graphql';

export const graphqlClient = new GraphQLClient(endpoint, {
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_GRAPHQL_TOKEN ?? ""}`,
    'Content-Type': 'application/json',
  },
  // Убираем credentials: 'include' из-за CORS ошибки
  // credentials: 'include',
});

export default graphqlClient;
