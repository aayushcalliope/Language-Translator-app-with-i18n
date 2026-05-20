'use client';
import React from 'react';
import { useTranslations } from 'next-intl';
import {ToggleGroup, ToggleGroupItem} from '../Components/ui/toggle-group';
import Link from 'next/link';
const Sidebar = () => {
  const t = useTranslations('Sidebar');
  return (
    <aside className="w-[250px] flex flex-col h-screen bg-blue-400 p-8">
      <h2 className="">{t('title')}</h2>
      <ToggleGroup className='flex flex-col gap-2' variant="outline" type="single" >
        <Link href='/en'>
        <ToggleGroupItem value="list" aria-label={t('languages.one')}>
          {t('languages.one')}
        </ToggleGroupItem>
        </Link>
        <Link href='/ne'>
        <ToggleGroupItem value="grid" aria-label={t('languages.two')}>
          {t('languages.two')}
        </ToggleGroupItem>
        </Link>
        <Link href='/fr'>
        <ToggleGroupItem value="cards" aria-label={t('languages.three')}>
          {t('languages.three')}
        </ToggleGroupItem>
        </Link>
      </ToggleGroup>
    </aside>
  );
};

export default Sidebar;
