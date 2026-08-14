import { NodeGraphBackground } from 'performative-ui';

export default function App() {
  return (
    <div>
      <NodeGraphBackground
	density={500}
	linkColor="#500000"
        colors={["#800000", "#840000", "#880000", "#8c0000", "#900000", "#940000", "#980000", "#9c0000", "#a00000", "#a40000", "#a80000", "#ac0000", "#b00000", "#b40000", "#b80000", "#bc0000", "#c00000", "#c40000", "#c80000", "#cc0000"]}
      />
    </div>
  );
}

