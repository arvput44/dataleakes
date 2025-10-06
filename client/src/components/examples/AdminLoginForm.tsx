import { AdminLoginForm } from '../AdminLoginForm';

export default function AdminLoginFormExample() {
  return <AdminLoginForm onLogin={() => console.log('Login successful')} />;
}
