import dynamic from 'next/dynamic';

const AdminApp = dynamic(() => import('../src/admin/App').then((mod) => mod.AdminApp), {
  ssr: false
});

export default function Index() {
  return <AdminApp />;
}

/** Force dynamic render so static generation does not pull in document chunk in invalid context. */
export function getServerSideProps() {
  return { props: {} };
}
