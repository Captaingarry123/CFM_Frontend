/**
 * Who is on board now, from the sign-ons that Crewing records ashore.
 *
 * WHY nobody types this list on the ship: a second list would differ from the one the office
 * and the contracts use. Somebody who is missing here was not signed on, and has no access either.
 */
import React, { useEffect, useState } from 'react';
import { DataTable, Select } from '../../ui';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { listCrewOnBoard } from '../../services/v2/crewApi';
import { Field, TextInput } from '../client-admin/parts';
import { localToday } from '../forms/postedLists';
import { expiryText, holds, withinSoon } from '../forms/shipLists';

const DECK = ['chief-officer', 'second-officer', 'third-officer', 'bosun', 'ab-os'];
const ENGINE = ['chief-engineer', 'second-engineer', 'third-engineer', 'eto', 'oiler-wiper', 'fitter', 'welder'];
const IN = { all: () => true, deck: (p) => DECK.includes(p.rank), engine: (p) => ENGINE.includes(p.rank) };
const TITLES = { all: 'Crew on board', deck: 'Deck crew on board', engine: 'Engine crew on board' };
const SHOW = [{ value: '', label: 'Everyone' }, { value: 'ending', label: 'Contract over or ends within 90 days' }];
const day = (iso) => iso.slice(0, 10);
const endText = (date, today) => {
  if (!date) return '—';
  return date < today ? `${date}, over` : expiryText(date, today);
};

/** group: all, deck or engine. */
export default function CrewList({ group }) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const [show, setShow] = useState('');
  const [search, setSearch] = useState('');
  useEffect(() => {
    let left = false;
    listCrewOnBoard()
      .then((r) => !left && setItems(r.items))
      .catch((e) => !left && setError(v2ErrorMessage(e, 'Could not load the crew list')));
    return () => {
      left = true;
    };
  }, []);

  if (error) return <p role="alert" className="!text-xs">{error}</p>;
  const today = localToday();
  const people = (items || []).filter(IN[group]);
  const rows = people.filter((p) => (!show || withinSoon(p.contractEndsOn, today)) && holds([p.fullName, p.rankName, p.nationality], search));
  const ships = new Set(people.map((p) => p.vesselId)).size;
  const text = (key, label, value) => ({ key, label, render: value, exportValue: value });
  const columns = [
    text('fullName', 'Name', (p) => p.fullName),
    text('rankName', 'Rank', (p) => p.rankName),
    text('nationality', 'Nationality', (p) => p.nationality || '—'),
    ...(ships > 1 ? [text('vesselName', 'Vessel', (p) => p.vesselName)] : []),
    text('signedOnAt', 'Joined', (p) => [day(p.signedOnAt), p.signOnPort].filter(Boolean).join(', ')),
    text('contractEndsOn', 'Contract ends', (p) => endText(p.contractEndsOn, today)),
    text('contractRef', 'Contract', (p) => p.contractRef),
  ];
  return (
    <section aria-label={TITLES[group]} className="!space-y-2">
      <h3 className="!text-sm font-semibold !text-dx-text">{TITLES[group]}{items ? `: ${people.length}` : ''}</h3>
      <p className="!text-xs !text-dx-muted">Signed on by Crewing. If somebody is missing or has left, ask the Crewing Officer to sign them on or off.</p>
      <div className="flex flex-wrap items-end gap-2">
        <Select label="Show" value={show} onChange={setShow} options={SHOW} />
        <Field label="Search crew"><TextInput value={search} onChange={setSearch} placeholder="Name, rank or nationality" /></Field>
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        loading={!items}
        emptyMessage={people.length ? 'Nobody matches these filters' : 'Nobody is signed on to this ship yet'}
        report={{ title: TITLES[group], subtitle: `${rows.length} people on ${today}` }}
      />
    </section>
  );
}
