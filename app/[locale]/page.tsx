import {use} from 'react';
import {setRequestLocale} from 'next-intl/server';
import {useTranslations} from 'next-intl';
import Sidebar from '@/Components/Sidebar';
import Mainpanel from '@/Components/Mainpanel';
 type Props = {
   params: Promise<{locale: string}>;
 };
export default function HomePage({params}:Props) {
  const {locale} = use(params);

  // Enable static rendering
  setRequestLocale(locale);

  // Once the request locale is set, you
  // can call hooks from `next-intl

  return (
    <div className='flex flex-row gap-2 w-full h-screen'>
      <Sidebar/>
      <Mainpanel/>
    </div>
    );
}