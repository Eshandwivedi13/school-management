import Link from 'next/link'

export default function Home() {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>School Management System</h1>
      <div style={{ marginTop: '2rem' }}>
        <Link href="/add-school" style={{ marginRight: '1rem', padding: '0.5rem 1rem', backgroundColor: '#0070f3', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
          Add New School
        </Link>
        <Link href="/show-schools" style={{ padding: '0.5rem 1rem', backgroundColor: '#0070f3', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
          View Schools
        </Link>
      </div>
    </div>
  )
}