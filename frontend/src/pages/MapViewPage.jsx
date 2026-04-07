import { useMemo } from 'react';
import ReactFlow, { Background, Controls } from 'reactflow';
import 'reactflow/dist/style.css';

export default function MapViewPage() {
  const nodes = useMemo(() => [
    { id: '1', position: { x: 100, y: 100 }, data: { label: 'Vision' }, style: { background: '#0891b2', color: '#fff' } },
    { id: '2', position: { x: 350, y: 100 }, data: { label: 'Goal A' } },
    { id: '3', position: { x: 350, y: 220 }, data: { label: 'Goal B' } }
  ], []);

  const edges = useMemo(() => [
    { id: 'e1-2', source: '1', target: '2' },
    { id: 'e1-3', source: '1', target: '3' }
  ], []);

  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold">Map View</h1>
      <div className="h-[65vh] rounded-xl border border-slate-800 bg-slate-900">
        <ReactFlow nodes={nodes} edges={edges} fitView>
          <Background />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}
