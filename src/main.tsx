import { render } from 'preact';
import { App } from './ui/App';
import { session } from './net/session';
import './styles.css';

render(<App />, document.getElementById('app')!);

// Para testes automatizados e depuração
(window as any).__vpu = session;
