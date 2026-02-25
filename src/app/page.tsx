import { redirect } from 'next/navigation';

export default function Home() {
  // Directly redirect default root to the main companies feature
  redirect('/companies');
}
