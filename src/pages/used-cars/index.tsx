import type { GetServerSideProps } from 'next';
import { USED_CAR_REVALIDATE_SECONDS } from '@/constants/usedCarModels';
import Metadata from '@/components/Common/Metadata';
import { getUsedCarMonths } from '@/services/usedCars';

export default function UsedCarsIndex() {
  return (
    <>
      <Metadata title='중고 전기차 시세' url='/used-cars' />
      <h1 className='page-title'>중고 전기차 시세</h1>
      <p className='page-description'>아직 등록된 가격 기록이 없습니다.</p>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  // This Next.js version cannot prerender a getStaticProps redirect. Cache the
  // redirect itself so a new survey month shows up within an hour.
  res.setHeader(
    'Cache-Control',
    `public, s-maxage=${USED_CAR_REVALIDATE_SECONDS}, stale-while-revalidate=86400`,
  );
  const [latestMonth] = await getUsedCarMonths();
  if (!latestMonth) return { props: {} };

  return {
    redirect: {
      destination: `/used-cars/${latestMonth}`,
      permanent: false,
    },
  };
};
