export const articles = [
  {
    id: 'mcp-auth', number: '01', date: '2026', category: 'Personal project · AiNode',
    title: 'Debugging an Integration in AiNode',
    description: 'A project reflection on finding why an MCP tool integration could start but could not complete authenticated calls.',
    diagram: ['AiNode', 'MCP', 'Tool', 'Service'],
    intro: 'While building AiNode, I connected an agent workflow to external tools through MCP. One integration started successfully, but its authenticated tool calls failed when launched by the application. I traced the application path instead of assuming the model itself was at fault.',
    sections: [
      ['Situation', 'The MCP integration could start, but authenticated tool execution failed when AiNode launched the server.'],
      ['Task', 'I needed to find which part of the integration path was losing the information required for authentication.'],
      ['Action', 'I traced execution from AiNode through the transport to the spawned server process. The key difference was the environment available to that process, so I corrected how the required configuration was passed across that boundary.'],
      ['Result and reflection', 'Authenticated tool execution worked again. This taught me to debug an agent integration as a complete software path: workflow, transport, process setup, credentials, and external service.'],
    ],
  },
  {
    id: 'ec2-constraints', number: '02', date: '2026', category: 'Personal project · AiNode',
    title: 'Getting AiNode Ready to Run on AWS',
    description: 'The practical thinking behind deploying a multi-container project with Docker and Nginx.',
    diagram: ['EC2', 'Frontend', 'Backend', 'Containers'],
    intro: 'For AiNode, I wanted the project to run outside my development machine. I deployed it on AWS EC2 using Docker and Nginx, with separate frontend and backend containers. The work made me think about how the pieces connect, what configuration belongs in each environment, and how to tell a build problem from a deployment problem.',
    sections: [
      ['Situation', 'AiNode had a frontend and backend that worked in development, and I wanted to run the application on AWS.'],
      ['Task', 'I needed a deployment setup to build and serve the frontend, run the backend, and route requests between them.'],
      ['Action', 'I used Docker to package the services, Nginx to handle web traffic, and configured the EC2 environment, networking, and application settings. I treated each part as a boundary to verify rather than assuming a successful local run meant the deployment was ready.'],
      ['Result and reflection', 'AiNode runs on EC2 with Docker and Nginx. The main lesson was to make the path from build to running service understandable, so configuration and routing issues can be investigated one piece at a time.'],
    ],
  },
  {
    id: 'agent-tools', number: '03', date: '2026', category: 'Personal project · AiNode',
    title: 'Designing AiNode Around Tool-Using Agents',
    description: 'How building a project that connects agents to external tools changed the way I think about application boundaries.',
    diagram: ['Agent', 'Reason', 'MCP', 'Action'],
    intro: 'AiNode is a project for building AI agents and automated workflows. I used LangChain and LangGraph to coordinate steps, and MCP to connect workflows with tools such as Gmail, Google Calendar, and Instagram. Building this made the design question more concrete: what should the model decide, and what should the application control?',
    sections: [
      ['Situation', 'A basic chat flow returns text. AiNode needed workflows that could also use external services.'],
      ['Task', 'I wanted to connect multi-step agent workflows to tools while keeping integrations understandable and maintainable.'],
      ['Action', 'I used LangChain and LangGraph for workflow orchestration and MCP for tool connections. I treated tool execution and integration configuration as application responsibilities, with the model participating in the workflow rather than owning the integration boundary.'],
      ['Result and reflection', 'AiNode supports workflows that can interact with external tools. I learned to think through state, authentication, and failure handling alongside model behavior whenever an application can take actions.'],
    ],
  },
  {
    id: 'tenant-security', number: '04', date: '2026', category: 'Personal project · Skillio',
    title: 'Thinking Through Institution Boundaries in Skillio',
    description: 'A project reflection on keeping courses, students, and access associated with the right institution.',
    diagram: ['Institution', 'Courses', 'Students', 'Access'],
    intro: 'Skillio is a learning platform designed for independent institutions to manage courses, students, content, and access on shared infrastructure. While working on that model, I had to think beyond whether a user was signed in: each operation also needed to make sense for that user’s institution.',
    sections: [
      ['Situation', 'Skillio serves multiple institutions on shared application infrastructure, with institution-owned courses, students, and content.'],
      ['Task', 'The project needed to make institution context part of how educator and student workflows access those resources.'],
      ['Action', 'I worked on institution-scoped authorization and role-based operations, keeping institution ownership in view across the relevant workflows and resource access.'],
      ['Result and reflection', 'The project supports institution-scoped learning workflows. The design lesson is that identity and resource ownership answer different questions, so both should be considered when a shared application reads or changes institution data.'],
    ],
  },
]

export const articleNotes = {
  'mcp-auth': ['How I approached it', 'I followed the request one boundary at a time: the application, the transport, the server process, and the external service. This kept the investigation focused on what changed when the server was launched by AiNode. The experience reinforced a practical habit for me: when an integration fails, check how it is run and configured before changing the model behavior.'],
  'ec2-constraints': ['How I approached it', 'I thought of deployment as a connected path rather than a single server setup. The frontend build, backend service, routing, environment settings, and network access all have to line up. Working through those pieces helped me reason about where a deployment issue could live and what to check first.'],
  'agent-tools': ['How I approached it', 'The design question I return to is which decisions belong to the workflow and which responsibilities belong to the application. The model can take part in choosing a next step, while the application defines its integrations and provides the configuration needed to use them. That separation gives me a clearer way to reason about agent features as I add them.'],
  'tenant-security': ['How I approached it', 'I think about institution context at the point where a workflow reaches a resource. A user’s role and the institution that owns the resource are related, but they answer separate questions. Keeping both in mind makes the product model easier to reason about as more institutions and workflows are added.'],
}
