import React from 'react';
import { useTranslations } from 'next-intl';

const Mainpanel = () => {
  const t = useTranslations('Mainpanel');
  return (
    <div className="flex flex-col flex-1 p-8 gap-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <textarea
        className="w-full h-40 p-4 border rounded-md resize-none"
        placeholder={t('placeholder')}
      />
      <button className="bg-blue-500 text-white px-6 py-2 rounded-md w-fit">
        {t('button')}
      </button>
      <div className="w-full h-40 p-4 border rounded-md text-gray-400">
        {t('result')}
      </div>
    </div>
  );
};

export default Mainpanel;