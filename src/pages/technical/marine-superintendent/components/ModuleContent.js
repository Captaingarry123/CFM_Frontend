import React, { useEffect, useMemo, useState } from 'react';
import { CONTENT_MAP } from '../shared/MarineSuperintendentPortalData';
import { processMsTabContent } from '../shared/utils/processMsTabContent';
import AccessBanner from './AccessBanner';
import HtmlContent from './HtmlContent';
import HistoryTable from './HistoryTable';
import ModuleTabs from './ModuleTabs';
import MsReviewModal from './MsReviewModal';
import OpenRealForm from '../../shared/OpenRealForm';

const accessLabel = (access) => {
  if (access === 'FULL') return 'Full Access — Create, Edit, Review, Escalate';
  if (access === 'LIM' || access === 'LIMITED') return 'Limited Access — Summary-level data only';
  return 'View Only — Read access for coordination';
};

const ModuleContent = ({
  activeModule,
  currentModule,
  currentTab,
  onTabChange,
  onModuleHome,
}) => {
  const [openReview, setOpenReview] = useState(null);

  useEffect(() => {
    setOpenReview(null);
  }, [currentModule, currentTab]);

  const { blocks, reviews } = useMemo(() => {
    const key = `${currentModule}-${currentTab}`;
    const contentFn = CONTENT_MAP[key];
    const html = contentFn ? contentFn() : '<div class="card">Content loading...</div>';
    return processMsTabContent(html);
  }, [currentModule, currentTab]);

  return (
    <>
      <div className="bc">
        <a
          href="#ms-portal"
          onClick={(event) => {
            event.preventDefault();
            onModuleHome();
          }}
        >
          Marine Superintendent
        </a>
        <span>›</span>
        {activeModule.name}
      </div>

      <div className="ph">
        <div>
          <h1>{activeModule.name}</h1>
          <p>{accessLabel(activeModule.access)}</p>
        </div>
      </div>

      <div className="tabs-row">
        <ModuleTabs tabs={activeModule.tabs} currentTab={currentTab} onTabChange={onTabChange} />
        {/* No "Log ORB Entry" here: oil record book entries are made on board by the Chief
            Engineer, never by the office. The superintendent reviews the ship's records. */}
        {currentModule === 'ncr' && currentTab === 0 && activeModule.access === 'FULL' && (
          <OpenRealForm name="nonConformity" label="+ Raise NCR" className="btn btn-ops btn-sm tabs-action-btn" />
        )}
        {currentModule === 'inspections' && currentTab === 0 && activeModule.access === 'FULL' && (
          <OpenRealForm name="inspection" label="+ Log PSC Inspection" className="btn btn-ops btn-sm tabs-action-btn" />
        )}
      </div>

      <AccessBanner module={activeModule} />

      {blocks.map((block, index) => {
        if (block.type === 'history') {
          return <HistoryTable key={`history-${index}`} entries={block.entries} />;
        }
        return (
          <HtmlContent
            key={`html-${index}`}
            html={block.html}
            reviews={reviews}
            onOpenReview={setOpenReview}
          />
        );
      })}

      {openReview && <MsReviewModal data={openReview} onClose={() => setOpenReview(null)} />}
    </>
  );
};

export default ModuleContent;
