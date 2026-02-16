import { useState } from 'react';
import AsyncButton from './AsyncButton';

const simulateSubmission = () =>
  new Promise<void>((resolve) => setTimeout(resolve, 1600));

export default function AsyncActionDemo() {
  const [status, setStatus] = useState('Haz clic para comprobar el estado deshabilitado.');

  const handleAsyncAction = async () => {
    setStatus('Procesando…');
    await simulateSubmission();
    setStatus('Listo. El botón está disponible nuevamente.');
  };

  return (
    <div className="cta-panel">
      <p>{status}</p>
      <AsyncButton label="Ejecutar tarea" onClick={handleAsyncAction} />
    </div>
  );
}
