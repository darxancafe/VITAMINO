export default function EnvTestPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Environment Variables Test</h1>
      
      <div className="space-y-4">
        <div className="p-4 border rounded-lg">
          <h2 className="font-semibold mb-2">GraphQL Endpoint:</h2>
          <code className="bg-gray-100 p-2 rounded block">
            {process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || 'Not set'}
          </code>
        </div>
        
        <div className="p-4 border rounded-lg">
          <h2 className="font-semibold mb-2">OpenAI API Key:</h2>
          <code className="bg-gray-100 p-2 rounded block">
            {process.env.OPENAI_API_KEY ? 
              `${process.env.OPENAI_API_KEY.substring(0, 10)}...` : 
              'Not set'
            }
          </code>
        </div>
        
        <div className="p-4 border rounded-lg">
          <h2 className="font-semibold mb-2">NextAuth URL:</h2>
          <code className="bg-gray-100 p-2 rounded block">
            {process.env.NEXTAUTH_URL || 'Not set'}
          </code>
        </div>
        
        <div className="p-4 border rounded-lg">
          <h2 className="font-semibold mb-2">Node Environment:</h2>
          <code className="bg-gray-100 p-2 rounded block">
            {process.env.NODE_ENV || 'Not set'}
          </code>
        </div>
      </div>
    </div>
  );
}
