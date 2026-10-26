import { useEffect, useState } from 'react';
import axios from 'axios';
import { openProductPreview, setWalkthroughGlobalVisibility } from './productPreviewBus';
import { API_BASE_URL } from '../utils/api';
import {
  PRODUCT_PREVIEW_ALL_LIVE_EVENTS,
  PRODUCT_PREVIEW_LIVE_DEBOUNCE_MS,
  subscribeToLiveRefresh,
  subscribeToWalkthroughVisibility,
} from '../services/socket';

const publicApi = axios.create({ baseURL: API_BASE_URL, timeout: 30000 });

const IMG = '/images/homepage';

const STORIES = [
  {
    id: 'crew-change',
    title: 'A crew change',
    muted:
      'Today it lives in four inboxes: crewing, the manning agent, the travel desk and the port agent.',
    body: 'In DexCentral it is one record. The agent uploads the certificates, crewing confirms the date, the seafarer gets the flight on their phone, and the Master sees it all as it happens.',
    image: `${IMG}/c3d342089a7e6f605e1524c268953b9c.jpg`,
    alt: 'Seafarers in orange coveralls at an opening in a ship side',
    reverse: false,
  },
  {
    id: 'defect',
    title: 'A defect',
    muted:
      'Today it becomes an email, then a spreadsheet line, then a drydock item nobody can trace back.',
    body: "In DexCentral the Chief Engineer's report, the spares order and the repair stay linked until the job is closed.",
    image: `${IMG}/dc0fb25b1343ce4c6955aca00b85545f.jpg`,
    alt: "An orange chain hoist hanging in a ship's engine room",
    reverse: true,
  },
  {
    id: 'port-call',
    title: 'A port call',
    muted:
      'Today its instructions, crew logistics and disbursement account scatter across a dozen email threads.',
    body: 'In DexCentral, operations, the port agent and finance share one workspace for the call, from arrival to the final account.',
    image: `${IMG}/7da08c5433ae7017213926b112321011.jpg`,
    alt: 'Gantry cranes working a container ship at a port',
    reverse: false,
  },
];

export default function SimplifiedHomeSections() {
  const [isWalkthroughVisible, setIsWalkthroughVisible] = useState(() => {
    try {
      const cached = localStorage.getItem('dex_walkthrough_visible');
      return cached !== null ? cached === 'true' : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    let cancelled = false;

    const checkVisibility = async () => {
      try {
        const { data } = await publicApi.get('/product-preview/visibility');
        if (!cancelled && typeof data?.isWalkthroughVisible === 'boolean') {
          setIsWalkthroughVisible(data.isWalkthroughVisible);
          setWalkthroughGlobalVisibility(data.isWalkthroughVisible);
        }
      } catch (err) {
        // Fallback gracefully on network error
        console.error('Failed to check product preview visibility:', err);
      }
    };

    checkVisibility();

    // Instant Socket.IO real-time update (< 1s) when admin toggles button
    const unsubscribeSocket = subscribeToWalkthroughVisibility((payload) => {
      if (cancelled) return;
      if (payload && typeof payload.isWalkthroughVisible === 'boolean') {
        setIsWalkthroughVisible(payload.isWalkthroughVisible);
        setWalkthroughGlobalVisibility(payload.isWalkthroughVisible);
      } else {
        checkVisibility();
      }
    });

    const unsubscribeDebounced = subscribeToLiveRefresh(
      PRODUCT_PREVIEW_ALL_LIVE_EVENTS,
      checkVisibility,
      PRODUCT_PREVIEW_LIVE_DEBOUNCE_MS
    );

    return () => {
      cancelled = true;
      unsubscribeSocket?.();
      unsubscribeDebounced?.();
    };
  }, []);

  return (
    <>
      <section className="hp-hero" id="home">
        <img
          className="hp-hero-bg"
          src={`${IMG}/7d863801b1aa166ad763feb2cdfe4bf3.jpg`}
          alt="A loaded container ship under way at sea, seen from above"
        />
        <div className="hp-hero-overlay" aria-hidden="true" />
        <div className="hp-hero-inner">
          <h1>Ships don&apos;t fail in departments. They fail in the gaps between them.</h1>
          <p className="hp-hero-lead">
            DexCentral is one ship management platform. The crew on board and the team ashore work from
            the same record, and so do your agents and vendors.
          </p>
          <div className="hp-hero-actions">
            {isWalkthroughVisible ? (
              <>
                <button type="button" className="btn-primary" onClick={openProductPreview}>
                  Product walkthrough
                </button>
                <a href="#preview" className="hp-btn-outline-light">
                  Watch the film
                </a>
              </>
            ) : (
              <a href="#preview" className="btn-primary">
                Watch the film
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="hp-section" id="why">
        <h2>Most maritime software is bought one department at a time. The work isn&apos;t.</h2>
        {STORIES.map((story) => (
          <div
            key={story.id}
            className={`hp-story${story.reverse ? ' hp-story--reverse' : ''}`}
          >
            {!story.reverse ? (
              <img className="hp-story-img" src={story.image} alt={story.alt} />
            ) : null}
            <div className="hp-story-copy">
              <h3>{story.title}</h3>
              <p className="hp-story-muted">{story.muted}</p>
              <p>{story.body}</p>
            </div>
            {story.reverse ? (
              <img className="hp-story-img" src={story.image} alt={story.alt} />
            ) : null}
          </div>
        ))}
      </section>

      <section className="hp-section hp-section--tight-top" id="crew">
        <div className="hp-section-head">
          <h2>Built first for the crew on board and the team ashore.</h2>
          <p>
            A workspace for each job. Then it reaches the partners you depend on: manning agents,
            vendors and port agents, each seeing only the vessels and records that are theirs.
          </p>
        </div>
        <div className="hp-pair">
          <figure className="hp-figure">
            <img
              className="hp-story-img"
              src={`${IMG}/5248beb9f96e9aa214bd1e207b59d309.jpg`}
              alt="A ship's bridge at night with navigation screens lit"
            />
            <figcaption>
              <strong>On the bridge.</strong> The Master and officers see crew, defects and port
              instructions for their own ship.
            </figcaption>
          </figure>
          <figure className="hp-figure">
            <img
              className="hp-story-img"
              src={`${IMG}/6e6ffe400d6f061803901b31f4d802fd.jpg`}
              alt="A ship's engine control room with switchboards and consoles"
            />
            <figcaption>
              <strong>In the engine control room.</strong> Engineers log maintenance and raise
              defects where the work happens.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="hp-section--dark" id="preview">
        <div className="hp-section-inner">
          <div className="hp-section-head">
            <div>
              <h2>Forty seconds inside the Tech Director portal.</h2>
              <p>Built on seven connected modules, from crewing to purchasing.</p>
            </div>
            {isWalkthroughVisible ? (
              <button type="button" className="hp-btn-outline-light" onClick={openProductPreview}>
                Open the product preview
              </button>
            ) : null}
          </div>
          <video
            className="hp-video"
            src={`${IMG}/d890a7b7501c680d0531659c801c4717.mp4`}
            poster={`${IMG}/e9cb608e1f4a860c25be3e6932d6ff7f.jpg`}
            controls
            playsInline
            preload="metadata"
            aria-label="DexCentral product film: the Tech Director portal"
          />
          <p className="hp-video-note">Shown with demonstration data.</p>
        </div>
      </section>
    </>
  );
}
