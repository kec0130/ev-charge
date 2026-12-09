import Image from 'next/image';
import Link from 'next/link';
import type { UsedCar } from '@/types/supabase';
import { getUsedCarModelByName } from '@/utils/usedCarModels';
import Icon from '../Common/Icon';

export default function UsedCarListItem({ usedCar }: { usedCar: UsedCar }) {
  const model = getUsedCarModelByName(usedCar.name);
  const body = (
    <>
      <div className='car-image'>
        <Image src={usedCar.image || '/og.png'} alt='' width={340} height={224} />
      </div>
      <div className='car-copy'>
        <h3>{usedCar.name}</h3>
        <p>조사 당시 매물 가격</p>
        <strong className='car-price'>
          {usedCar.min_price.toLocaleString('ko-KR')} ~ {usedCar.max_price.toLocaleString('ko-KR')}
          만 원
        </strong>
        {model ? (
          <span className='car-card-more'>
            가격 추이 <Icon name='arrow' size={16} />
          </span>
        ) : null}
      </div>
    </>
  );
  return (
    <li className='car-card'>
      {model ? (
        <Link href={`/used-cars/model/${model.slug}`} className='car-card-link'>
          {body}
        </Link>
      ) : (
        <div className='car-card-link'>{body}</div>
      )}
    </li>
  );
}
