import type { GetStaticProps, InferGetStaticPropsType } from 'next';
import { USED_CAR_REVALIDATE_SECONDS } from '@/constants/usedCarModels';
import Metadata from '@/components/Common/Metadata';
import { AdPanel } from '@/components/Common/GuideSidebar';
import ModelIndex from '@/components/UsedCars/ModelIndex';
import { listUsedCars } from '@/services/usedCars';
import { buildModelSummaries, listSurveyMonths, type ModelSummary } from '@/utils/usedCarModels';

export default function UsedCarModelIndex({
  models,
  months,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Metadata
        title='차종별 중고 전기차 시세'
        description='아이오닉5, 테슬라 모델Y, EV6처럼 검색이 많은 차종의 월별 중고 호가 범위입니다. 실거래가가 아닌 조사 자료입니다.'
        keywords='중고 전기차 시세, 차종별 중고 시세, 아이오닉5 중고, 테슬라 모델Y 중고, EV6 중고'
        url='/used-cars/model'
      />
      <ModelIndex models={models} months={months} />
      <AdPanel />
    </>
  );
}

export const getStaticProps: GetStaticProps<{
  models: ModelSummary[];
  months: string[];
}> = async () => {
  const rows = await listUsedCars();
  return {
    props: {
      models: buildModelSummaries(rows),
      months: listSurveyMonths(rows),
    },
    revalidate: USED_CAR_REVALIDATE_SECONDS,
  };
};
