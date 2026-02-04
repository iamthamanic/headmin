import type { GetServerSidePropsContext } from 'next';

interface ErrorProps {
  statusCode?: number;
}

/** Custom error page – getServerSideProps forces dynamic render to avoid Next.js "Html outside _document" during static export. */
function Error({ statusCode }: ErrorProps) {
  return (
    <div style={{ padding: 48, textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1>{statusCode ?? 'Fehler'}</h1>
      <p>{statusCode === 404 ? 'Seite nicht gefunden.' : 'Ein Fehler ist aufgetreten.'}</p>
    </div>
  );
}

/** Force dynamic so this page is not statically pre-rendered (avoids Html/_document chunk issue). */
export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  const statusCode = ctx.res?.statusCode ?? 500;
  return { props: { statusCode } };
}

export default Error;
