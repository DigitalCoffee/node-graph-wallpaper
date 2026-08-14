import { NodeGraphBackground } from 'performative-ui';

export default function App() {
  return (
    <div>
      <NodeGraphBackground
	density={500}
	linkColor="#50097f"
        colors={["#8a2fc7", "#846e94"]}
      />
    </div>
  );
}

