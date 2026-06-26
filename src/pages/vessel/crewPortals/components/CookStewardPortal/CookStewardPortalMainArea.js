import React from 'react';
import { PortalTopbar } from '../PortalSidebar';

const CookStewardPortalMainArea = ({ portalHandlers, contentRef, pageTitle, sessionInfo, handleRootClick }) => (
  <div className="main" onClick={handleRootClick}>
    <PortalTopbar
      pageTitle={pageTitle}
      topbarUserId="cook-topbar-user"
      sessionInfo={sessionInfo}
      rankPrefix="Cook"
    />
    <div className="content" ref={contentRef}>
            <div className={`screen${portalHandlers.activeScreen === 's-dash' ? ' active' : ''}`} id="s-dash">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-chart-line"></i>
                    Dashboard
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="kpi-grid">
                    <div className="kpi-card green">
                      <h4>
                        Today's Meals
                      </h4>
                      <div className="value">
                        3
                      </div>
                      <div className="sub">
                        Breakfast done, Lunch prep, Dinner planned
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Crew On Board
                      </h4>
                      <div className="value">
                        22
                      </div>
                      <div className="sub">
                        All crew accounted for meals
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        Provisions Status
                      </h4>
                      <div className="value">
                        18 days
                      </div>
                      <div className="sub">
                        Next provisioning: Shanghai 21-Jun
                      </div>
                    </div>
                    <div className="kpi-card teal">
                      <h4>
                        HACCP Score
                      </h4>
                      <div className="value">
                        96%
                      </div>
                      <div className="sub">
                        Last audit: 15-Jun-2026
                      </div>
                    </div>
                    <div className="kpi-card red">
                      <h4>
                        Low Stock Items
                      </h4>
                      <div className="value">
                        4
                      </div>
                      <div className="sub">
                        Fresh veg, eggs, milk, bread flour
                      </div>
                    </div>
                    <div className="kpi-card purple">
                      <h4>
                        Food Waste
                      </h4>
                      <div className="value">
                        2.1 kg
                      </div>
                      <div className="sub">
                        Daily avg — within MARPOL target
                      </div>
                    </div>
                  </div>
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-clock"></i>
                      Today's Meal Schedule — 19-Jun-2026
                    </h3>
                  </div>
                  <div style={{ padding: '16px 22px' }}>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Meal
                          </th>
                          <th>
                            Time
                          </th>
                          <th>
                            Menu
                          </th>
                          <th>
                            Special Diets
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <strong>
                              Breakfast
                            </strong>
                          </td>
                          <td>
                            0700-0800
                          </td>
                          <td>
                            Fried rice, eggs, sausage, toast, fruit
                          </td>
                          <td>
                            Halal sausage (2 crew)
                          </td>
                          <td>
                            <span className="status status-good">
                              Served
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Lunch
                            </strong>
                          </td>
                          <td>
                            1200-1300
                          </td>
                          <td>
                            Grilled chicken, steamed rice, stir-fry vegetables, soup
                          </td>
                          <td>
                            Vegetarian option (1 crew)
                          </td>
                          <td>
                            <span className="status status-warning">
                              Prep
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Dinner
                            </strong>
                          </td>
                          <td>
                            1800-1900
                          </td>
                          <td>
                            Fish fillet, mashed potato, salad, fresh bread
                          </td>
                          <td>
                            No shellfish (1 crew)
                          </td>
                          <td>
                            <span className="status status-info">
                              Planned
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Night Snack
                            </strong>
                          </td>
                          <td>
                            2300
                          </td>
                          <td>
                            Sandwiches, fruit, thermos coffee
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-info">
                              Planned
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-exclamation-triangle"></i>
                    <div>
                      <strong>
                        Provision Alert:
                      </strong>
                      Fresh vegetables and eggs running low. Shanghai provisioning scheduled 21-Jun — submit order to Master by 20-Jun 1200.
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-menu' ? ' active' : ''}`} id="s-menu">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-book-open"></i>
                    Menu Planning
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['mn'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('mn', 0)}>
                    This Week's Menu
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['mn'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('mn', 1)}>
                    Plan New Menu
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['mn'] ?? 0) === 0 ? ' active' : ''}`} id="mn-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-book-open"></i>
                    <div>
                      <strong>
                        Weekly Menu Plan — Week 25 (16-22 Jun 2026)
                      </strong>
                      . Approved by Master. Covers all dietary requirements for 22 crew.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Day
                        </th>
                        <th>
                          Breakfast
                        </th>
                        <th>
                          Lunch
                        </th>
                        <th>
                          Dinner
                        </th>
                        <th>
                          Night Snack
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>
                            Mon 16
                          </strong>
                        </td>
                        <td>
                          Congee, eggs, toast
                        </td>
                        <td>
                          Beef stew, rice, vegetables
                        </td>
                        <td>
                          Pasta carbonara, salad
                        </td>
                        <td>
                          Sandwiches
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Tue 17
                          </strong>
                        </td>
                        <td>
                          Pancakes, fruit, eggs
                        </td>
                        <td>
                          Fried chicken, kimchi, rice
                        </td>
                        <td>
                          Pork chops, potatoes, soup
                        </td>
                        <td>
                          Noodles
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Wed 18
                          </strong>
                        </td>
                        <td>
                          Omelette, sausage, toast
                        </td>
                        <td>
                          Fish curry, steamed rice
                        </td>
                        <td>
                          BBQ ribs, coleslaw, bread
                        </td>
                        <td>
                          Rice porridge
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Thu 19
                          </strong>
                        </td>
                        <td>
                          Fried rice, eggs, sausage
                        </td>
                        <td>
                          Grilled chicken, stir-fry veg
                        </td>
                        <td>
                          Fish fillet, mashed potato
                        </td>
                        <td>
                          Sandwiches
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Fri 20
                          </strong>
                        </td>
                        <td>
                          French toast, bacon, fruit
                        </td>
                        <td>
                          Seafood soup, garlic bread
                        </td>
                        <td>
                          Roast chicken, rice, greens
                        </td>
                        <td>
                          Instant noodles
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Sat 21
                          </strong>
                        </td>
                        <td>
                          Full breakfast (Shanghai day)
                        </td>
                        <td>
                          Bibimbap, soup
                        </td>
                        <td>
                          Fresh provisions — Chef special
                        </td>
                        <td>
                          Fruit plate
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Sun 22
                          </strong>
                        </td>
                        <td>
                          Brunch: waffles, eggs, fruit
                        </td>
                        <td>
                          Sunday roast, gravy, veg
                        </td>
                        <td>
                          Adobo, steamed rice
                        </td>
                        <td>
                          Cake + coffee
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['mn'] ?? 0) === 1 ? ' active' : ''}`} id="mn-1">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-pen"></i>
                    <div>
                      <strong>
                        Plan next week's menu.
                      </strong>
                      Consider crew preferences, dietary requirements, available provisions, and cultural variety. Submit to Master for approval.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Week
                      </label>
                      <select>
                        <option>
                          Week 26 (23-29 Jun 2026)
                        </option>
                        <option>
                          Week 27 (30 Jun - 06 Jul 2026)
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Crew Count
                      </label>
                      <input type="number" value="22" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '13px', fontWeight: '600' }}>
                    Monday Menu
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Breakfast
                      </label>
                      <input type="text" placeholder="e.g. Congee, eggs, toast, fruit" />
                    </div>
                    <div className="form-group">
                      <label>
                        Lunch
                      </label>
                      <input type="text" placeholder="e.g. Beef stew, rice, vegetables" />
                    </div>
                    <div className="form-group">
                      <label>
                        Dinner
                      </label>
                      <input type="text" placeholder="e.g. Pasta carbonara, salad, bread" />
                    </div>
                    <div className="form-group">
                      <label>
                        Night Snack
                      </label>
                      <input type="text" placeholder="e.g. Sandwiches, fruit" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '13px', fontWeight: '600' }}>
                    Tuesday Menu
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Breakfast
                      </label>
                      <input type="text" placeholder="Enter breakfast menu" />
                    </div>
                    <div className="form-group">
                      <label>
                        Lunch
                      </label>
                      <input type="text" placeholder="Enter lunch menu" />
                    </div>
                    <div className="form-group">
                      <label>
                        Dinner
                      </label>
                      <input type="text" placeholder="Enter dinner menu" />
                    </div>
                    <div className="form-group">
                      <label>
                        Night Snack
                      </label>
                      <input type="text" placeholder="Enter night snack" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '13px', fontWeight: '600' }}>
                    Dietary Notes
                  </h4>
                  <div className="form-group">
                    <label>
                      Special Dietary Accommodations This Week
                    </label>
                    <textarea placeholder="e.g. 2 crew halal, 1 vegetarian, 1 no shellfish allergy. Include Ramadan/fasting schedules if applicable."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Cultural Considerations
                    </label>
                    <textarea placeholder="e.g. Korean crew prefer rice-based meals, Filipino crew enjoy adobo/sinigang. Sunday special request: baking day."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Provisions Available
                    </label>
                    <textarea placeholder="Note any limited stock items that affect menu choices..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        Master — Capt. Anderson (for approval)
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Menu for Approval
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-meallog' ? ' active' : ''}`} id="s-meallog">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-clipboard-list"></i>
                    Meal Service Log
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ml'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ml', 0)}>
                    Service History
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ml'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ml', 1)}>
                    Log Meal
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ml'] ?? 0) === 0 ? ' active' : ''}`} id="ml-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-clipboard-list"></i>
                    <div>
                      <strong>
                        Log each meal after service.
                      </strong>
                      Record headcount, feedback, leftovers. This data feeds the food waste tracker and helps with provisioning.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Date
                        </th>
                        <th>
                          Meal
                        </th>
                        <th>
                          Headcount
                        </th>
                        <th>
                          Served
                        </th>
                        <th>
                          Leftover
                        </th>
                        <th>
                          Feedback
                        </th>
                        <th>
                          Logged By
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          19-Jun
                        </td>
                        <td>
                          Breakfast
                        </td>
                        <td>
                          20/22
                        </td>
                        <td>
                          Fried rice, eggs, sausage, toast
                        </td>
                        <td>
                          0.3 kg
                        </td>
                        <td>
                          <span className="status status-good">
                            Good
                          </span>
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun
                        </td>
                        <td>
                          Dinner
                        </td>
                        <td>
                          22/22
                        </td>
                        <td>
                          BBQ ribs, coleslaw, bread
                        </td>
                        <td>
                          0.5 kg
                        </td>
                        <td>
                          <span className="status status-good">
                            Excellent
                          </span>
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun
                        </td>
                        <td>
                          Lunch
                        </td>
                        <td>
                          21/22
                        </td>
                        <td>
                          Fish curry, steamed rice
                        </td>
                        <td>
                          0.8 kg
                        </td>
                        <td>
                          <span className="status status-good">
                            Good
                          </span>
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun
                        </td>
                        <td>
                          Breakfast
                        </td>
                        <td>
                          20/22
                        </td>
                        <td>
                          Omelette, sausage, toast
                        </td>
                        <td>
                          0.2 kg
                        </td>
                        <td>
                          <span className="status status-good">
                            Good
                          </span>
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                      </tr>
                      <tr>
                        <td>
                          17-Jun
                        </td>
                        <td>
                          Dinner
                        </td>
                        <td>
                          22/22
                        </td>
                        <td>
                          Pork chops, potatoes, soup
                        </td>
                        <td>
                          0.3 kg
                        </td>
                        <td>
                          <span className="status status-good">
                            Good
                          </span>
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ml'] ?? 0) === 1 ? ' active' : ''}`} id="ml-1">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Meal
                      </label>
                      <select>
                        <option>
                          Breakfast
                        </option>
                        <option>
                          Lunch
                        </option>
                        <option selected>
                          Dinner
                        </option>
                        <option>
                          Night Snack
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Headcount
                      </label>
                      <input type="number" value="22" min="1" max="30" />
                    </div>
                    <div className="form-group">
                      <label>
                        Total Crew On Board
                      </label>
                      <input type="number" value="22" readOnly />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Menu Served
                    </label>
                    <textarea placeholder="What was actually served (may differ from plan)...">
                      Fish fillet, mashed potato, salad, fresh bread
                    </textarea>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Leftover Food (kg)
                      </label>
                      <input type="number" step="0.1" value="0.0" min="0" />
                    </div>
                    <div className="form-group">
                      <label>
                        Crew Feedback
                      </label>
                      <select>
                        <option>
                          Excellent
                        </option>
                        <option selected>
                          Good
                        </option>
                        <option>
                          Average
                        </option>
                        <option>
                          Poor
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Notes
                    </label>
                    <textarea placeholder="Any issues, complaints, substitutions, or positive feedback..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Special Diet Served
                    </label>
                    <textarea placeholder="e.g. Halal option for 2 crew — separate pan used. Vegetarian plate for ETO."></textarea>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Log Meal Service
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-dietary' ? ' active' : ''}`} id="s-dietary">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-heart-pulse"></i>
                    Crew Dietary Profile
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-heart-pulse"></i>
                    <div>
                      <strong>
                        Crew dietary requirements, allergies, and cultural preferences.
                      </strong>
                      Updated at sign-on. Ensure every meal accommodates these requirements.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Crew Member
                        </th>
                        <th>
                          Rank
                        </th>
                        <th>
                          Nationality
                        </th>
                        <th>
                          Diet Type
                        </th>
                        <th>
                          Allergies
                        </th>
                        <th>
                          Religious / Cultural
                        </th>
                        <th>
                          Notes
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Ahmed, Hassan
                        </td>
                        <td>
                          AB
                        </td>
                        <td>
                          Egyptian
                        </td>
                        <td>
                          <span className="status status-warning">
                            Halal
                          </span>
                        </td>
                        <td>
                          None
                        </td>
                        <td>
                          Halal meat required
                        </td>
                        <td>
                          No pork, no alcohol in cooking
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Ali, Mohammed
                        </td>
                        <td>
                          Oiler
                        </td>
                        <td>
                          Bangladeshi
                        </td>
                        <td>
                          <span className="status status-warning">
                            Halal
                          </span>
                        </td>
                        <td>
                          None
                        </td>
                        <td>
                          Halal meat required
                        </td>
                        <td>
                          Prefers spicy food
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Kowalski, Piotr
                        </td>
                        <td>
                          ETO
                        </td>
                        <td>
                          Polish
                        </td>
                        <td>
                          <span className="status status-good">
                            Vegetarian
                          </span>
                        </td>
                        <td>
                          None
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          Lacto-ovo vegetarian
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Yamamoto, Kenji
                        </td>
                        <td>
                          3/O
                        </td>
                        <td>
                          Japanese
                        </td>
                        <td>
                          Regular
                        </td>
                        <td>
                          <span className="status status-danger">
                            Shellfish
                          </span>
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          Severe allergy — no cross-contamination
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Petrov, Alexei
                        </td>
                        <td>
                          C/E
                        </td>
                        <td>
                          Russian
                        </td>
                        <td>
                          Regular
                        </td>
                        <td>
                          Lactose intolerant
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          No milk-based sauces, use alternatives
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Garcia, Jose
                        </td>
                        <td>
                          Steward
                        </td>
                        <td>
                          Filipino
                        </td>
                        <td>
                          Regular
                        </td>
                        <td>
                          None
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          —
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Reyes, Marco
                        </td>
                        <td>
                          Messman
                        </td>
                        <td>
                          Filipino
                        </td>
                        <td>
                          Regular
                        </td>
                        <td>
                          None
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          —
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div style={{ marginTop: '16px' }}>
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-triangle-exclamation"></i>
                      <div>
                        <strong>
                          ALLERGY ALERT:
                        </strong>
                        3/O Yamamoto — severe shellfish allergy. Separate utensils must be used. No cross-contamination with shrimp paste, fish sauce containing shellfish, or shared cooking oil.
                      </div>
                    </div>
                  </div>
                  <h4 style={{ margin: '18px 0 10px', fontSize: '14px' }}>
                    Dietary Summary
                  </h4>
                  <div className="kpi-grid">
                    <div className="kpi-card amber">
                      <h4>
                        Halal Required
                      </h4>
                      <div className="value">
                        2
                      </div>
                      <div className="sub">
                        Ahmed (AB), Ali (Oiler)
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Vegetarian
                      </h4>
                      <div className="value">
                        1
                      </div>
                      <div className="sub">
                        Kowalski (ETO)
                      </div>
                    </div>
                    <div className="kpi-card red">
                      <h4>
                        Allergies
                      </h4>
                      <div className="value">
                        2
                      </div>
                      <div className="sub">
                        Shellfish (1), Lactose (1)
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Regular Diet
                      </h4>
                      <div className="value">
                        17
                      </div>
                      <div className="sub">
                        No restrictions
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-inventory' ? ' active' : ''}`} id="s-inventory">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-boxes-stacked"></i>
                    Provisions Inventory
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['iv'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('iv', 0)}>
                    Stock Levels
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['iv'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('iv', 1)}>
                    Temperature Log
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['iv'] ?? 0) === 0 ? ' active' : ''}`} id="iv-0">
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-boxes-stacked"></i>
                    <div>
                      <strong>
                        4 items below minimum stock level.
                      </strong>
                      Shanghai provisioning on 21-Jun — prepare order list by 20-Jun 1200.
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>
                    Dry Store
                  </h4>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Item
                        </th>
                        <th>
                          Current Stock
                        </th>
                        <th>
                          Unit
                        </th>
                        <th>
                          Min Level
                        </th>
                        <th>
                          Days Left
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Rice (long grain)
                        </td>
                        <td>
                          120
                        </td>
                        <td>
                          kg
                        </td>
                        <td>
                          50
                        </td>
                        <td>
                          28
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Flour (bread)
                        </td>
                        <td>
                          8
                        </td>
                        <td>
                          kg
                        </td>
                        <td>
                          15
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          <span className="status status-danger">
                            Low
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Pasta
                        </td>
                        <td>
                          35
                        </td>
                        <td>
                          kg
                        </td>
                        <td>
                          15
                        </td>
                        <td>
                          18
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Cooking oil
                        </td>
                        <td>
                          25
                        </td>
                        <td>
                          ltr
                        </td>
                        <td>
                          10
                        </td>
                        <td>
                          14
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Sugar
                        </td>
                        <td>
                          18
                        </td>
                        <td>
                          kg
                        </td>
                        <td>
                          10
                        </td>
                        <td>
                          22
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Canned goods (assorted)
                        </td>
                        <td>
                          45
                        </td>
                        <td>
                          tins
                        </td>
                        <td>
                          20
                        </td>
                        <td>
                          30
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h4 style={{ margin: '18px 0 10px', fontSize: '13px', fontWeight: '600' }}>
                    Cold Store (Fridge 2-4°C)
                  </h4>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Item
                        </th>
                        <th>
                          Current
                        </th>
                        <th>
                          Unit
                        </th>
                        <th>
                          Min
                        </th>
                        <th>
                          Days Left
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Fresh vegetables (mixed)
                        </td>
                        <td>
                          12
                        </td>
                        <td>
                          kg
                        </td>
                        <td>
                          20
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          <span className="status status-danger">
                            Low
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Eggs
                        </td>
                        <td>
                          30
                        </td>
                        <td>
                          pcs
                        </td>
                        <td>
                          60
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          <span className="status status-danger">
                            Low
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Milk (UHT)
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          ltr
                        </td>
                        <td>
                          10
                        </td>
                        <td>
                          3
                        </td>
                        <td>
                          <span className="status status-danger">
                            Low
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Cheese
                        </td>
                        <td>
                          3
                        </td>
                        <td>
                          kg
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          7
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Fresh fruit
                        </td>
                        <td>
                          15
                        </td>
                        <td>
                          kg
                        </td>
                        <td>
                          10
                        </td>
                        <td>
                          5
                        </td>
                        <td>
                          <span className="status status-warning">
                            Watch
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h4 style={{ margin: '18px 0 10px', fontSize: '13px', fontWeight: '600' }}>
                    Frozen Store (-18°C)
                  </h4>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Item
                        </th>
                        <th>
                          Current
                        </th>
                        <th>
                          Unit
                        </th>
                        <th>
                          Min
                        </th>
                        <th>
                          Days Left
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Chicken (whole/portions)
                        </td>
                        <td>
                          40
                        </td>
                        <td>
                          kg
                        </td>
                        <td>
                          15
                        </td>
                        <td>
                          20
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Beef
                        </td>
                        <td>
                          25
                        </td>
                        <td>
                          kg
                        </td>
                        <td>
                          10
                        </td>
                        <td>
                          15
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Pork
                        </td>
                        <td>
                          20
                        </td>
                        <td>
                          kg
                        </td>
                        <td>
                          10
                        </td>
                        <td>
                          14
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Fish (fillet)
                        </td>
                        <td>
                          18
                        </td>
                        <td>
                          kg
                        </td>
                        <td>
                          8
                        </td>
                        <td>
                          12
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Frozen vegetables
                        </td>
                        <td>
                          15
                        </td>
                        <td>
                          kg
                        </td>
                        <td>
                          8
                        </td>
                        <td>
                          10
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['iv'] ?? 0) === 1 ? ' active' : ''}`} id="iv-1">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-temperature-half"></i>
                    <div>
                      <strong>
                        Storage temperature log.
                      </strong>
                      Record twice daily (0600 and 1800). Flag any exceedance immediately.
                    </div>
                  </div>
                  <div className="temp-log">
                    <div className="temp-item ok">
                      <div className="temp-val">
                        3.2°C
                      </div>
                      <div className="temp-lbl">
                        Fridge #1
                      </div>
                    </div>
                    <div className="temp-item ok">
                      <div className="temp-val">
                        2.8°C
                      </div>
                      <div className="temp-lbl">
                        Fridge #2
                      </div>
                    </div>
                    <div className="temp-item ok">
                      <div className="temp-val">
                        -19.5°C
                      </div>
                      <div className="temp-lbl">
                        Freezer #1
                      </div>
                    </div>
                    <div className="temp-item ok">
                      <div className="temp-val">
                        -18.2°C
                      </div>
                      <div className="temp-lbl">
                        Freezer #2
                      </div>
                    </div>
                    <div className="temp-item ok">
                      <div className="temp-val">
                        22.1°C
                      </div>
                      <div className="temp-lbl">
                        Dry Store
                      </div>
                    </div>
                    <div className="temp-item warn">
                      <div className="temp-val">
                        24.8°C
                      </div>
                      <div className="temp-lbl">
                        Galley Ambient
                      </div>
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '13px', fontWeight: '600' }}>
                    Temperature Log — Last 7 Days
                  </h4>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Date
                        </th>
                        <th>
                          Time
                        </th>
                        <th>
                          Fridge #1
                        </th>
                        <th>
                          Fridge #2
                        </th>
                        <th>
                          Freezer #1
                        </th>
                        <th>
                          Freezer #2
                        </th>
                        <th>
                          Dry Store
                        </th>
                        <th>
                          Logged By
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          19-Jun
                        </td>
                        <td>
                          0600
                        </td>
                        <td>
                          3.2°C
                        </td>
                        <td>
                          2.8°C
                        </td>
                        <td>
                          -19.5°C
                        </td>
                        <td>
                          -18.2°C
                        </td>
                        <td>
                          22.1°C
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun
                        </td>
                        <td>
                          1800
                        </td>
                        <td>
                          3.0°C
                        </td>
                        <td>
                          2.9°C
                        </td>
                        <td>
                          -19.1°C
                        </td>
                        <td>
                          -18.5°C
                        </td>
                        <td>
                          22.4°C
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun
                        </td>
                        <td>
                          0600
                        </td>
                        <td>
                          3.1°C
                        </td>
                        <td>
                          2.7°C
                        </td>
                        <td>
                          -19.3°C
                        </td>
                        <td>
                          -18.0°C
                        </td>
                        <td>
                          21.8°C
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                      </tr>
                      <tr>
                        <td>
                          17-Jun
                        </td>
                        <td>
                          1800
                        </td>
                        <td>
                          3.3°C
                        </td>
                        <td>
                          3.0°C
                        </td>
                        <td>
                          -18.9°C
                        </td>
                        <td>
                          -18.4°C
                        </td>
                        <td>
                          22.0°C
                        </td>
                        <td>
                          Messman Reyes
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h4 style={{ margin: '18px 0 10px', fontSize: '13px', fontWeight: '600' }}>
                    Record Temperature
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Time
                      </label>
                      <select>
                        <option>
                          0600
                        </option>
                        <option selected>
                          1800
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Fridge #1 (°C)
                      </label>
                      <input type="number" step="0.1" placeholder="2-4°C normal" />
                    </div>
                    <div className="form-group">
                      <label>
                        Fridge #2 (°C)
                      </label>
                      <input type="number" step="0.1" placeholder="2-4°C normal" />
                    </div>
                    <div className="form-group">
                      <label>
                        Freezer #1 (°C)
                      </label>
                      <input type="number" step="0.1" placeholder="-18°C or below" />
                    </div>
                    <div className="form-group">
                      <label>
                        Freezer #2 (°C)
                      </label>
                      <input type="number" step="0.1" placeholder="-18°C or below" />
                    </div>
                    <div className="form-group">
                      <label>
                        Dry Store (°C)
                      </label>
                      <input type="number" step="0.1" placeholder="15-25°C normal" />
                    </div>
                    <div className="form-group">
                      <label>
                        Galley Ambient (°C)
                      </label>
                      <input type="number" step="0.1" placeholder="Record ambient" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Anomalies / Notes
                    </label>
                    <textarea placeholder="Report any temperature exceedance or equipment issues..."></textarea>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Save Temperature Log
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-request' ? ' active' : ''}`} id="s-request">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-cart-shopping"></i>
                    Provisions Request
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('pr', 0)}>
                    My Requests
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('pr', 1)}>
                    New Order
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pr'] ?? 0) === 0 ? ' active' : ''}`} id="pr-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-cart-shopping"></i>
                    <div>
                      <strong>
                        Provision requests submitted to Master.
                      </strong>
                      Master approves, then order is sent to ship chandler at next port.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Req #
                        </th>
                        <th>
                          Date
                        </th>
                        <th>
                          Port
                        </th>
                        <th>
                          Items
                        </th>
                        <th>
                          Est. Cost
                        </th>
                        <th>
                          Status
                        </th>
                        <th>
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          PROV-026-018
                        </td>
                        <td>
                          18-Jun-2026
                        </td>
                        <td>
                          Shanghai
                        </td>
                        <td>
                          42 items
                        </td>
                        <td>
                          $3,850
                        </td>
                        <td>
                          <span className="status status-warning">
                            Pending Master
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            <i className="fa-solid fa-eye"></i>
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PROV-026-017
                        </td>
                        <td>
                          10-Jun-2026
                        </td>
                        <td>
                          Busan
                        </td>
                        <td>
                          38 items
                        </td>
                        <td>
                          $3,200
                        </td>
                        <td>
                          <span className="status status-good">
                            Delivered
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            <i className="fa-solid fa-eye"></i>
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PROV-026-016
                        </td>
                        <td>
                          01-Jun-2026
                        </td>
                        <td>
                          Kobe
                        </td>
                        <td>
                          35 items
                        </td>
                        <td>
                          $2,980
                        </td>
                        <td>
                          <span className="status status-good">
                            Delivered
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            <i className="fa-solid fa-eye"></i>
                            View
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pr'] ?? 0) === 1 ? ' active' : ''}`} id="pr-1">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-pen"></i>
                    <div>
                      <strong>
                        Create provision order for next port.
                      </strong>
                      Based on current stock levels and menu plan. Submit to Master for approval.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Port of Supply
                      </label>
                      <select>
                        <option>
                          Shanghai — ETA 21-Jun-2026
                        </option>
                        <option>
                          Ningbo — ETA 28-Jun-2026
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Days to Cover
                      </label>
                      <input type="number" value="14" min="7" max="30" />
                    </div>
                    <div className="form-group">
                      <label>
                        Crew Count
                      </label>
                      <input type="number" value="22" />
                    </div>
                    <div className="form-group">
                      <label>
                        Budget Limit (USD)
                      </label>
                      <input type="number" value="4000" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '13px', fontWeight: '600' }}>
                    Fresh Provisions (Perishable)
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Fresh Vegetables (kg)
                      </label>
                      <input type="number" value="80" />
                    </div>
                    <div className="form-group">
                      <label>
                        Fresh Fruit (kg)
                      </label>
                      <input type="number" value="40" />
                    </div>
                    <div className="form-group">
                      <label>
                        Eggs (pcs)
                      </label>
                      <input type="number" value="300" />
                    </div>
                    <div className="form-group">
                      <label>
                        Milk — UHT (ltr)
                      </label>
                      <input type="number" value="30" />
                    </div>
                    <div className="form-group">
                      <label>
                        Bread / Baked Goods
                      </label>
                      <input type="number" value="20" />
                    </div>
                    <div className="form-group">
                      <label>
                        Cheese (kg)
                      </label>
                      <input type="number" value="5" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '13px', fontWeight: '600' }}>
                    Meat & Protein (Frozen)
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Chicken (kg)
                      </label>
                      <input type="number" value="30" />
                    </div>
                    <div className="form-group">
                      <label>
                        Beef (kg)
                      </label>
                      <input type="number" value="20" />
                    </div>
                    <div className="form-group">
                      <label>
                        Pork (kg)
                      </label>
                      <input type="number" value="15" />
                    </div>
                    <div className="form-group">
                      <label>
                        Fish / Seafood (kg)
                      </label>
                      <input type="number" value="15" />
                    </div>
                    <div className="form-group">
                      <label>
                        Halal Meat (kg)
                      </label>
                      <input type="number" value="8" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 10px', fontSize: '13px', fontWeight: '600' }}>
                    Dry Goods & Staples
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Rice (kg)
                      </label>
                      <input type="number" value="50" />
                    </div>
                    <div className="form-group">
                      <label>
                        Flour (kg)
                      </label>
                      <input type="number" value="20" />
                    </div>
                    <div className="form-group">
                      <label>
                        Pasta (kg)
                      </label>
                      <input type="number" value="10" />
                    </div>
                    <div className="form-group">
                      <label>
                        Cooking Oil (ltr)
                      </label>
                      <input type="number" value="15" />
                    </div>
                    <div className="form-group">
                      <label>
                        Sugar (kg)
                      </label>
                      <input type="number" value="8" />
                    </div>
                    <div className="form-group">
                      <label>
                        Canned Goods (tins)
                      </label>
                      <input type="number" value="30" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Additional Items / Special Requests
                    </label>
                    <textarea placeholder="e.g. Spices (cumin, turmeric, paprika), soy sauce, fish sauce, kimchi..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        Master — Capt. Anderson (for approval)
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Provision Request
                    </button>
                    <button className="btn btn-outline">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-haccp' ? ' active' : ''}`} id="s-haccp">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-shield-virus"></i>
                    Galley Hygiene / HACCP
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['hc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('hc', 0)}>
                    Daily Checklist
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['hc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('hc', 1)}>
                    Compliance History
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['hc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('hc', 2)}>
                    Equipment
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['hc'] ?? 0) === 0 ? ' active' : ''}`} id="hc-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-shield-virus"></i>
                    <div>
                      <strong>
                        Daily HACCP / hygiene checklist.
                      </strong>
                      Complete every morning before meal preparation begins. Non-compliance must be reported.
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>
                    Daily Galley Hygiene Checklist — 19-Jun-2026
                  </h4>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    All work surfaces cleaned and sanitized
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Cutting boards washed (color-coded: red=meat, green=veg, blue=fish)
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Knife set cleaned and stored properly
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Floor swept and mopped (non-slip mats in place)
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Hand wash station: soap, sanitizer, paper towels stocked
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Fridge/freezer temperatures checked and logged
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Food stored with dates — FIFO (First In First Out) confirmed
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Raw and cooked food stored separately
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Pest traps inspected — no signs of infestation
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Fire extinguisher (galley) — checked and accessible
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Grease trap cleaned
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Galley ventilation operational
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Staff uniforms: clean aprons, hairnets, gloves available
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Mess room tables and chairs wiped down
                  </div>
                  <div className="form-group" style={{ marginTop: '14px' }}>
                    <label>
                      Non-Compliance Notes
                    </label>
                    <textarea placeholder="Describe any items not meeting standard..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Completed By
                    </label>
                    <select>
                      <option>
                        C/Cook Santos, Miguel
                      </option>
                      <option>
                        Messman Reyes, Marco
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-check"></i>
                      Submit Daily Checklist
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['hc'] ?? 0) === 1 ? ' active' : ''}`} id="hc-1">
                  <div className="kpi-grid">
                    <div className="kpi-card green">
                      <h4>
                        Current HACCP Score
                      </h4>
                      <div className="value">
                        96%
                      </div>
                      <div className="sub">
                        Target: 95%+
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Consecutive Compliant Days
                      </h4>
                      <div className="value">
                        28
                      </div>
                      <div className="sub">
                        Last non-compliance: 22-May
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Last Inspection
                      </h4>
                      <div className="value">
                        15-Jun
                      </div>
                      <div className="sub">
                        By C/O — passed
                      </div>
                    </div>
                    <div className="kpi-card teal">
                      <h4>
                        Next Inspection Due
                      </h4>
                      <div className="value">
                        29-Jun
                      </div>
                      <div className="sub">
                        Monthly HACCP audit
                      </div>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Date
                        </th>
                        <th>
                          Checklist Items
                        </th>
                        <th>
                          Completed
                        </th>
                        <th>
                          Score
                        </th>
                        <th>
                          By
                        </th>
                        <th>
                          Notes
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          18-Jun
                        </td>
                        <td>
                          14/14
                        </td>
                        <td>
                          14
                        </td>
                        <td>
                          <span className="status status-good">
                            100%
                          </span>
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                        <td>
                          All items compliant
                        </td>
                      </tr>
                      <tr>
                        <td>
                          17-Jun
                        </td>
                        <td>
                          14/14
                        </td>
                        <td>
                          13
                        </td>
                        <td>
                          <span className="status status-good">
                            93%
                          </span>
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                        <td>
                          Grease trap delayed — done by 1000
                        </td>
                      </tr>
                      <tr>
                        <td>
                          16-Jun
                        </td>
                        <td>
                          14/14
                        </td>
                        <td>
                          14
                        </td>
                        <td>
                          <span className="status status-good">
                            100%
                          </span>
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                        <td>
                          All items compliant
                        </td>
                      </tr>
                      <tr>
                        <td>
                          15-Jun
                        </td>
                        <td>
                          14/14
                        </td>
                        <td>
                          14
                        </td>
                        <td>
                          <span className="status status-good">
                            100%
                          </span>
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                        <td>
                          C/O inspection — passed
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['hc'] ?? 0) === 2 ? ' active' : ''}`} id="hc-2">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-wrench"></i>
                    <div>
                      <strong>
                        Galley equipment status.
                      </strong>
                      Report any defective equipment to C/E for repair.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Equipment
                        </th>
                        <th>
                          Location
                        </th>
                        <th>
                          Last Service
                        </th>
                        <th>
                          Next Service
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Gas Range (4 burner)
                        </td>
                        <td>
                          Main Galley
                        </td>
                        <td>
                          01-Jun-2026
                        </td>
                        <td>
                          01-Sep-2026
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Deep Fryer
                        </td>
                        <td>
                          Main Galley
                        </td>
                        <td>
                          01-Jun-2026
                        </td>
                        <td>
                          01-Sep-2026
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Oven
                        </td>
                        <td>
                          Main Galley
                        </td>
                        <td>
                          01-Jun-2026
                        </td>
                        <td>
                          01-Sep-2026
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Fridge #1
                        </td>
                        <td>
                          Cold Store
                        </td>
                        <td>
                          15-May-2026
                        </td>
                        <td>
                          15-Aug-2026
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Fridge #2
                        </td>
                        <td>
                          Cold Store
                        </td>
                        <td>
                          15-May-2026
                        </td>
                        <td>
                          15-Aug-2026
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Freezer #1
                        </td>
                        <td>
                          Frozen Store
                        </td>
                        <td>
                          15-May-2026
                        </td>
                        <td>
                          15-Aug-2026
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Freezer #2
                        </td>
                        <td>
                          Frozen Store
                        </td>
                        <td>
                          15-May-2026
                        </td>
                        <td>
                          15-Aug-2026
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Dishwasher
                        </td>
                        <td>
                          Scullery
                        </td>
                        <td>
                          01-Jun-2026
                        </td>
                        <td>
                          01-Sep-2026
                        </td>
                        <td>
                          <span className="status status-warning">
                            Noisy
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Meat Slicer
                        </td>
                        <td>
                          Main Galley
                        </td>
                        <td>
                          01-Jun-2026
                        </td>
                        <td>
                          01-Sep-2026
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Fire Suppression System
                        </td>
                        <td>
                          Above Range
                        </td>
                        <td>
                          01-Mar-2026
                        </td>
                        <td>
                          01-Sep-2026
                        </td>
                        <td>
                          <span className="status status-good">
                            OK
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-waste' ? ' active' : ''}`} id="s-waste">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-recycle"></i>
                    Food Waste / MARPOL
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['fw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('fw', 0)}>
                    Waste Tracker
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['fw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('fw', 1)}>
                    Record Waste
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['fw'] ?? 0) === 0 ? ' active' : ''}`} id="fw-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-recycle"></i>
                    <div>
                      <strong>
                        MARPOL Annex V — Food waste must be segregated.
                      </strong>
                      Within 12nm: food waste must be ground to &lt;25mm before discharge. Beyond 12nm: may be discharged as-is. In Special Areas: no discharge permitted.
                    </div>
                  </div>
                  <div className="kpi-grid">
                    <div className="kpi-card green">
                      <h4>
                        Today's Waste
                      </h4>
                      <div className="value">
                        2.1 kg
                      </div>
                      <div className="sub">
                        Within daily target (3 kg)
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Weekly Average
                      </h4>
                      <div className="value">
                        2.4 kg/day
                      </div>
                      <div className="sub">
                        Week 25 running average
                      </div>
                    </div>
                    <div className="kpi-card teal">
                      <h4>
                        Monthly Total
                      </h4>
                      <div className="value">
                        48 kg
                      </div>
                      <div className="sub">
                        Jun 2026 (1-19)
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        Current Zone
                      </h4>
                      <div className="value">
                        Open Sea
                      </div>
                      <div className="sub">
                        East China Sea — discharge permitted
                      </div>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Date
                        </th>
                        <th>
                          Meal
                        </th>
                        <th>
                          Food Waste (kg)
                        </th>
                        <th>
                          Type
                        </th>
                        <th>
                          Disposal Method
                        </th>
                        <th>
                          Logged By
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          19-Jun
                        </td>
                        <td>
                          Breakfast
                        </td>
                        <td>
                          0.3
                        </td>
                        <td>
                          Prep waste
                        </td>
                        <td>
                          Stored — awaiting discharge
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun
                        </td>
                        <td>
                          Dinner
                        </td>
                        <td>
                          0.5
                        </td>
                        <td>
                          Leftover food
                        </td>
                        <td>
                          Discharged >12nm (ground)
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun
                        </td>
                        <td>
                          Lunch
                        </td>
                        <td>
                          0.8
                        </td>
                        <td>
                          Prep waste + leftover
                        </td>
                        <td>
                          Discharged >12nm (ground)
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun
                        </td>
                        <td>
                          Breakfast
                        </td>
                        <td>
                          0.2
                        </td>
                        <td>
                          Prep waste
                        </td>
                        <td>
                          Discharged >12nm (ground)
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                      </tr>
                      <tr>
                        <td>
                          17-Jun
                        </td>
                        <td>
                          Dinner
                        </td>
                        <td>
                          0.3
                        </td>
                        <td>
                          Leftover food
                        </td>
                        <td>
                          Discharged >12nm
                        </td>
                        <td>
                          C/Cook Santos
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['fw'] ?? 0) === 1 ? ' active' : ''}`} id="fw-1">
                  <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>
                    Record Food Waste
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Meal
                      </label>
                      <select>
                        <option>
                          Breakfast
                        </option>
                        <option selected>
                          Lunch
                        </option>
                        <option>
                          Dinner
                        </option>
                        <option>
                          Night Snack
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Food Waste Weight (kg)
                      </label>
                      <input type="number" step="0.1" min="0" value="0.0" />
                    </div>
                    <div className="form-group">
                      <label>
                        Waste Type
                      </label>
                      <select>
                        <option>
                          Prep waste (peelings, trimmings)
                        </option>
                        <option>
                          Leftover food (uneaten)
                        </option>
                        <option>
                          Expired food
                        </option>
                        <option>
                          Mixed
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Disposal Method
                      </label>
                      <select>
                        <option>
                          Stored on board (awaiting discharge)
                        </option>
                        <option>
                          Discharged at sea (>12nm, ground &lt;25mm)
                        </option>
                        <option>
                          Discharged at sea (>12nm, as-is)
                        </option>
                        <option>
                          Discharged to port reception
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Distance from Land
                      </label>
                      <select>
                        <option>
                          > 12 nautical miles
                        </option>
                        <option>
                          3 - 12 nautical miles
                        </option>
                        <option>
                          &lt; 3 nautical miles
                        </option>
                        <option>
                          In port
                        </option>
                        <option>
                          Special Area (no discharge)
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Garbage Record Book Entry
                    </label>
                    <textarea placeholder="Entry for Oil Record Book / Garbage Record Book if applicable..."></textarea>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Log Food Waste
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-staff' ? ' active' : ''}`} id="s-staff">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-users"></i>
                    Messman Assignment
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['st'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('st', 0)}>
                    Staff Roster
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['st'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('st', 1)}>
                    Assign Tasks
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['st'] ?? 0) === 0 ? ' active' : ''}`} id="st-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-users"></i>
                    <div>
                      <strong>
                        Galley staff roster.
                      </strong>
                      Assign daily tasks to Steward and Messman. You supervise all catering department crew.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Name
                        </th>
                        <th>
                          Rank
                        </th>
                        <th>
                          Nationality
                        </th>
                        <th>
                          Duty Hours
                        </th>
                        <th>
                          Today's Task
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>
                            Santos, Miguel
                          </strong>
                        </td>
                        <td>
                          Chief Cook
                        </td>
                        <td>
                          Filipino
                        </td>
                        <td>
                          0500-1900
                        </td>
                        <td>
                          All meals — cooking, menu oversight
                        </td>
                        <td>
                          <span className="status status-good">
                            On Duty
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Garcia, Jose
                        </td>
                        <td>
                          Steward
                        </td>
                        <td>
                          Filipino
                        </td>
                        <td>
                          0600-1800
                        </td>
                        <td>
                          Mess room service, officer cabins, laundry
                        </td>
                        <td>
                          <span className="status status-good">
                            On Duty
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Reyes, Marco
                        </td>
                        <td>
                          Messman
                        </td>
                        <td>
                          Filipino
                        </td>
                        <td>
                          0600-1800
                        </td>
                        <td>
                          Dish washing, galley cleaning, stores assist
                        </td>
                        <td>
                          <span className="status status-good">
                            On Duty
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['st'] ?? 0) === 1 ? ' active' : ''}`} id="st-1">
                  <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>
                    Assign Tasks — Tomorrow
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-20" />
                    </div>
                    <div className="form-group">
                      <label>
                        Assign To
                      </label>
                      <select>
                        <option>
                          Garcia, Jose (Steward)
                        </option>
                        <option>
                          Reyes, Marco (Messman)
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Morning Tasks (0600-1200)
                    </label>
                    <textarea placeholder="e.g. Set up breakfast, serve officers mess, clean officer cabins 1-01 to 1-06...">
                      Set up breakfast 0630, serve officers mess 0700-0800, clean officer cabins
                    </textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Afternoon Tasks (1200-1800)
                    </label>
                    <textarea placeholder="e.g. Serve lunch, laundry collection, replenish mess room supplies...">
                      Serve lunch 1200-1300, laundry collection, mess room deep clean
                    </textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Special Instructions
                    </label>
                    <textarea placeholder="e.g. Shanghai arrival tomorrow — prepare for port provisioning, extra cleaning for visitors..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      PPE Required
                    </label>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Apron
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Gloves (food handling)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Hairnet
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Heat-resistant gloves (baking)
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Assign Tasks
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-defreport' ? ' active' : ''}`} id="s-defreport">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-triangle-exclamation"></i>
                    Deficiency Report
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('df', 0)}>
                    Open Deficiencies
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('df', 1)}>
                    Report New
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('df', 2)}>
                    Close Deficiency
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} id="df-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-triangle-exclamation"></i>
                    <div>
                      <strong>
                        Report galley deficiencies to C/O / Master.
                      </strong>
                      Equipment breakdowns, hygiene issues, structural damage in galley spaces.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          ID
                        </th>
                        <th>
                          Date
                        </th>
                        <th>
                          Location
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Severity
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          DEF-G-012
                        </td>
                        <td>
                          17-Jun
                        </td>
                        <td>
                          Scullery
                        </td>
                        <td>
                          Dishwasher making unusual noise — vibration when running
                        </td>
                        <td>
                          <span className="status status-warning">
                            Medium
                          </span>
                        </td>
                        <td>
                          <span className="status status-warning">
                            Reported
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          DEF-G-011
                        </td>
                        <td>
                          10-Jun
                        </td>
                        <td>
                          Mess Room
                        </td>
                        <td>
                          Air conditioning vent — weak airflow, possible filter block
                        </td>
                        <td>
                          <span className="status status-info">
                            Low
                          </span>
                        </td>
                        <td>
                          <span className="status status-good">
                            Fixed
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} id="df-1">
                  <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>
                    Report New Deficiency
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date Found
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Location
                      </label>
                      <select>
                        <option>
                          Main Galley
                        </option>
                        <option>
                          Scullery
                        </option>
                        <option>
                          Dry Store
                        </option>
                        <option>
                          Cold Store
                        </option>
                        <option>
                          Frozen Store
                        </option>
                        <option>
                          Officers Mess Room
                        </option>
                        <option>
                          Crew Mess Room
                        </option>
                        <option>
                          Pantry
                        </option>
                        <option>
                          Laundry
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Severity
                      </label>
                      <select>
                        <option>
                          Low — Inconvenience
                        </option>
                        <option selected>
                          Medium — Affects operations
                        </option>
                        <option>
                          High — Safety concern
                        </option>
                        <option>
                          Critical — Immediate risk
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Category
                      </label>
                      <select>
                        <option>
                          Equipment breakdown
                        </option>
                        <option>
                          Structural damage
                        </option>
                        <option>
                          Hygiene/Sanitation
                        </option>
                        <option>
                          Pest/Infestation
                        </option>
                        <option>
                          Ventilation/HVAC
                        </option>
                        <option>
                          Plumbing
                        </option>
                        <option>
                          Electrical
                        </option>
                        <option>
                          Fire safety equipment
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="Describe the deficiency in detail..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Immediate Action Taken
                    </label>
                    <textarea placeholder="What did you do to mitigate the issue?"></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Photo Evidence
                    </label>
                    <input type="file" accept="image/*" />
                  </div>
                  <div className="form-group">
                    <label>
                      Report To
                    </label>
                    <select>
                      <option>
                        C/O — Chief Officer (galley maintenance)
                      </option>
                      <option>
                        C/E — Chief Engineer (equipment repair)
                      </option>
                      <option>
                        Master — Capt. Anderson
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Report
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} id="df-2">
                  <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>
                    Close Resolved Deficiency
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Select Deficiency
                      </label>
                      <select>
                        <option>
                          DEF-G-012 — Dishwasher noise (Scullery)
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Date Resolved
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                  </div>
                  <h4 style={{ margin: '14px 0 8px', fontSize: '13px', fontWeight: '600' }}>
                    Closure Checklist
                  </h4>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Repair/fix verified by Chief Cook
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Equipment tested and operational
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    Area cleaned and safe
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    No further risk identified
                  </div>
                  <div className="form-group" style={{ marginTop: '10px' }}>
                    <label>
                      Resolution Summary
                    </label>
                    <textarea placeholder="Describe how the deficiency was resolved..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      After Photo
                    </label>
                    <input type="file" accept="image/*" />
                  </div>
                  <div className="form-group">
                    <label>
                      Submit Closure To
                    </label>
                    <select>
                      <option>
                        C/O — Chief Officer (for acknowledgment)
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-check-circle"></i>
                      Close Deficiency
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-incident' ? ' active' : ''}`} id="s-incident">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-burst"></i>
                    Incident Report
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ic'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ic', 0)}>
                    Recent Incidents
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ic'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ic', 1)}>
                    Report New
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ic'] ?? 0) === 0 ? ' active' : ''}`} id="ic-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-burst"></i>
                    <div>
                      <strong>
                        Report any galley incidents immediately.
                      </strong>
                      Burns, cuts, slips, near misses, fire events. Notify Master and C/O.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          ID
                        </th>
                        <th>
                          Date
                        </th>
                        <th>
                          Type
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Injury
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          INC-G-003
                        </td>
                        <td>
                          12-Jun
                        </td>
                        <td>
                          <span className="status status-warning">
                            Near Miss
                          </span>
                        </td>
                        <td>
                          Oil splash from deep fryer — no injury, grease guard was in place
                        </td>
                        <td>
                          None
                        </td>
                        <td>
                          <span className="status status-good">
                            Closed
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          INC-G-002
                        </td>
                        <td>
                          28-May
                        </td>
                        <td>
                          <span className="status status-danger">
                            Minor Injury
                          </span>
                        </td>
                        <td>
                          Messman Reyes — small cut on left hand while slicing vegetables
                        </td>
                        <td>
                          Minor cut
                        </td>
                        <td>
                          <span className="status status-good">
                            Closed
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ic'] ?? 0) === 1 ? ' active' : ''}`} id="ic-1">
                  <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>
                    Report Incident / Near Miss
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Time
                      </label>
                      <input type="time" value="12:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Type
                      </label>
                      <select>
                        <option>
                          Near Miss
                        </option>
                        <option>
                          Minor Injury
                        </option>
                        <option>
                          Major Injury
                        </option>
                        <option>
                          Fire / Smoke
                        </option>
                        <option>
                          Chemical Spill (cleaning agents)
                        </option>
                        <option>
                          Slip / Fall
                        </option>
                        <option>
                          Equipment Accident
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Location
                      </label>
                      <select>
                        <option>
                          Main Galley
                        </option>
                        <option>
                          Scullery
                        </option>
                        <option>
                          Mess Room
                        </option>
                        <option>
                          Dry Store
                        </option>
                        <option>
                          Cold Store
                        </option>
                        <option>
                          Pantry
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="What happened? Be specific..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Was Anyone Hurt?
                    </label>
                    <select>
                      <option>
                        No — near miss only
                      </option>
                      <option>
                        Yes — minor injury (first aid)
                      </option>
                      <option>
                        Yes — medical attention needed
                      </option>
                      <option>
                        Yes — serious injury
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Person Injured (if applicable)
                    </label>
                    <input type="text" placeholder="Name and rank" />
                  </div>
                  <div className="form-group">
                    <label>
                      Immediate Action Taken
                    </label>
                    <textarea placeholder="First aid applied, area secured, equipment shut down..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Root Cause (if known)
                    </label>
                    <textarea placeholder="e.g. Wet floor without warning sign, dull knife, distraction..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Preventive Measures
                    </label>
                    <textarea placeholder="What should be done to prevent this from happening again?"></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Photo Evidence
                    </label>
                    <input type="file" accept="image/*" />
                  </div>
                  <div className="form-group">
                    <label>
                      Report To
                    </label>
                    <select>
                      <option>
                        Master — Capt. Anderson
                      </option>
                      <option>
                        C/O — Chief Officer
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-danger">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Incident Report
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-resthours' ? ' active' : ''}`} id="s-resthours">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-bed"></i>
                    Hours of Rest
                  </h3>
                  <div className="ca"></div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('hr', 0)}>
                    My Hours
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('hr', 1)}>
                    Record Hours
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} id="hr-0">
                  <div className="kpi-grid">
                    <div className="kpi-card green">
                      <h4>
                        Today
                      </h4>
                      <div className="value">
                        14h
                      </div>
                      <div className="sub">
                        Work 0500-1900, rest 1900-0500
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        24h Rest
                      </h4>
                      <div className="value">
                        10h
                      </div>
                      <div className="sub">
                        Min 10h required
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        7-Day Total
                      </h4>
                      <div className="value">
                        78h
                      </div>
                      <div className="sub">
                        Min 77h required
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Compliance
                      </h4>
                      <div className="value">
                        OK
                      </div>
                      <div className="sub">
                        MLC 2006 compliant
                      </div>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Date
                        </th>
                        <th>
                          Work Period
                        </th>
                        <th>
                          Rest Period
                        </th>
                        <th>
                          Total Work
                        </th>
                        <th>
                          Total Rest
                        </th>
                        <th>
                          Compliant
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Mon 16-Jun
                        </td>
                        <td>
                          0500-1900
                        </td>
                        <td>
                          1900-0500
                        </td>
                        <td>
                          14h
                        </td>
                        <td>
                          10h
                        </td>
                        <td>
                          <span className="status status-good">
                            Yes
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Tue 17-Jun
                        </td>
                        <td>
                          0500-1900
                        </td>
                        <td>
                          1900-0500
                        </td>
                        <td>
                          14h
                        </td>
                        <td>
                          10h
                        </td>
                        <td>
                          <span className="status status-good">
                            Yes
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Wed 18-Jun
                        </td>
                        <td>
                          0500-1900
                        </td>
                        <td>
                          1900-0500
                        </td>
                        <td>
                          14h
                        </td>
                        <td>
                          10h
                        </td>
                        <td>
                          <span className="status status-good">
                            Yes
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Thu 19-Jun
                        </td>
                        <td>
                          0500-1930
                        </td>
                        <td>
                          1930-0500
                        </td>
                        <td>
                          14.5h
                        </td>
                        <td>
                          9.5h
                        </td>
                        <td>
                          <span className="status status-warning">
                            Check
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} id="hr-1">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-bed"></i>
                    <div>
                      <strong>
                        Record your daily hours.
                      </strong>
                      Chief Cook typically works 0500-1900 (14h). Submit to Master for verification. Note: galley staff often have longer hours — must ensure MLC compliance.
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-19" />
                    </div>
                    <div className="form-group">
                      <label>
                        Work Start
                      </label>
                      <input type="time" value="05:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Work End
                      </label>
                      <input type="time" value="19:00" />
                    </div>
                    <div className="form-group">
                      <label>
                        Break Period
                      </label>
                      <select>
                        <option>
                          None
                        </option>
                        <option>
                          30 min (0930-1000)
                        </option>
                        <option selected>
                          1 hour (1400-1500)
                        </option>
                        <option>
                          1.5 hours
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>
                      Overtime Reason (if >14h)
                    </label>
                    <textarea placeholder="If working beyond normal hours, state reason..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Submit To
                    </label>
                    <select>
                      <option>
                        Master — Capt. Anderson
                      </option>
                    </select>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Save Hours
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-certs' ? ' active' : ''}`} id="s-certs">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-certificate"></i>
                    My Certificates
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-certificate"></i>
                    <div>
                      <strong>
                        Your certificates and qualifications.
                      </strong>
                      Ship's Cook Certificate is mandatory under STCW/MLC. Inform Master before any certificate expires.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Certificate
                        </th>
                        <th>
                          Number
                        </th>
                        <th>
                          Issued
                        </th>
                        <th>
                          Expires
                        </th>
                        <th>
                          Authority
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>
                            Ship's Cook Certificate
                          </strong>
                        </td>
                        <td>
                          PHL-COOK-2018-3421
                        </td>
                        <td>
                          15-Mar-2018
                        </td>
                        <td>
                          —
                        </td>
                        <td>
                          MARINA, Philippines
                        </td>
                        <td>
                          <span className="status status-good">
                            No Expiry
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          STCW Basic Safety Training
                        </td>
                        <td>
                          BST-PHL-2020-8812
                        </td>
                        <td>
                          10-Jan-2020
                        </td>
                        <td>
                          10-Jan-2025
                        </td>
                        <td>
                          MARINA, Philippines
                        </td>
                        <td>
                          <span className="status status-danger">
                            Expired
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Food Safety & Hygiene (HACCP)
                        </td>
                        <td>
                          HACCP-2023-1104
                        </td>
                        <td>
                          20-Jun-2023
                        </td>
                        <td>
                          20-Jun-2028
                        </td>
                        <td>
                          DNV Maritime Academy
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Proficiency in Survival Craft
                        </td>
                        <td>
                          PSC-PHL-2020-4456
                        </td>
                        <td>
                          25-Jan-2020
                        </td>
                        <td>
                          25-Jan-2025
                        </td>
                        <td>
                          MARINA, Philippines
                        </td>
                        <td>
                          <span className="status status-danger">
                            Expired
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Advanced Fire Fighting
                        </td>
                        <td>
                          AFF-PHL-2020-5567
                        </td>
                        <td>
                          10-Feb-2020
                        </td>
                        <td>
                          10-Feb-2025
                        </td>
                        <td>
                          MARINA, Philippines
                        </td>
                        <td>
                          <span className="status status-danger">
                            Expired
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Medical First Aid
                        </td>
                        <td>
                          MFA-PHL-2020-6678
                        </td>
                        <td>
                          01-Mar-2020
                        </td>
                        <td>
                          01-Mar-2025
                        </td>
                        <td>
                          MARINA, Philippines
                        </td>
                        <td>
                          <span className="status status-danger">
                            Expired
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Security Awareness (ISPS)
                        </td>
                        <td>
                          ISPS-PHL-2020-7789
                        </td>
                        <td>
                          15-Mar-2020
                        </td>
                        <td>
                          15-Mar-2025
                        </td>
                        <td>
                          MARINA, Philippines
                        </td>
                        <td>
                          <span className="status status-danger">
                            Expired
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Panama Endorsement
                        </td>
                        <td>
                          PAN-R-2024-9923
                        </td>
                        <td>
                          01-Jul-2024
                        </td>
                        <td>
                          01-Jul-2029
                        </td>
                        <td>
                          Panama Maritime Auth
                        </td>
                        <td>
                          <span className="status status-good">
                            Valid
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="alert-box alert-danger">
                    <i className="fa-solid fa-exclamation-circle"></i>
                    <div>
                      <strong>
                        5 STCW certificates expired!
                      </strong>
                      BST, PSC, AFF, MFA, ISPS all expired Jan-Mar 2025. Renewal required at next crew change. Notify Master and company HR immediately.
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-emergency' ? ' active' : ''}`} id="s-emergency">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-bell"></i>
                    Emergency Procedures
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-danger">
                    <i className="fa-solid fa-bell"></i>
                    <div>
                      <strong>
                        KNOW YOUR MUSTER DUTIES.
                      </strong>
                      When alarm sounds, secure galley (shut off gas, close fire dampers) then proceed to muster station.
                    </div>
                  </div>
                  <div className="kpi-grid">
                    <div className="kpi-card red">
                      <h4>
                        Fire — Galley
                      </h4>
                      <div className="value">
                        <i className="fa-solid fa-fire" style={{ fontSize: '20px' }}></i>
                      </div>
                      <div className="sub">
                        Shut gas, activate suppression, evacuate
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        Abandon Ship
                      </h4>
                      <div className="value">
                        <i className="fa-solid fa-life-ring" style={{ fontSize: '20px' }}></i>
                      </div>
                      <div className="sub">
                        Lifeboat No.2 — crew
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        General Emergency
                      </h4>
                      <div className="value">
                        <i className="fa-solid fa-kit-medical" style={{ fontSize: '20px' }}></i>
                      </div>
                      <div className="sub">
                        First aid team support
                      </div>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Emergency
                        </th>
                        <th>
                          Your Station
                        </th>
                        <th>
                          Your Duty
                        </th>
                        <th>
                          First Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>
                            Fire — Galley
                          </strong>
                        </td>
                        <td>
                          Main Galley
                        </td>
                        <td>
                          Shut off gas supply, close fire dampers, use galley fire extinguisher (CO2). If fire spreads, activate fixed suppression system and evacuate.
                        </td>
                        <td>
                          Gas shut-off valve (port bulkhead)
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Fire — Elsewhere
                          </strong>
                        </td>
                        <td>
                          Muster Station
                        </td>
                        <td>
                          Report to muster station after securing galley. Stand by as stretcher party member.
                        </td>
                        <td>
                          Secure galley, bring first aid kit
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Abandon Ship
                          </strong>
                        </td>
                        <td>
                          Lifeboat No.2
                        </td>
                        <td>
                          Bring emergency rations from galley (water, biscuits). Assist with embarkation.
                        </td>
                        <td>
                          Grab emergency food box (pantry shelf)
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>
                            Man Overboard
                          </strong>
                        </td>
                        <td>
                          Muster Station
                        </td>
                        <td>
                          Stand by for head count. Prepare hot drinks for survivor recovery.
                        </td>
                        <td>
                          Report to muster station
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h4 style={{ margin: '18px 0 10px', fontSize: '14px' }}>
                    Galley Emergency Shut-Down Procedure
                  </h4>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    1. Shut off main gas valve (port bulkhead, marked red)
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    2. Turn off all burners and oven
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    3. Close galley fire dampers (ventilation duct)
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    4. Switch off deep fryer
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    5. Close galley door — proceed to muster station
                  </div>
                  <h4 style={{ margin: '18px 0 10px', fontSize: '14px' }}>
                    Emergency Contacts
                  </h4>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Contact
                        </th>
                        <th>
                          How to Reach
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Bridge (OOW)
                        </td>
                        <td>
                          CH 1 / Phone 101
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Master — Capt. Anderson
                        </td>
                        <td>
                          Phone 100 / Cabin 1-01
                        </td>
                      </tr>
                      <tr>
                        <td>
                          C/O — Chief Officer
                        </td>
                        <td>
                          Phone 301 / Cabin 2-01
                        </td>
                      </tr>
                      <tr>
                        <td>
                          C/E — Chief Engineer
                        </td>
                        <td>
                          Phone 200 / Cabin 2-05
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div style={{ marginTop: '16px' }}>
                    <div className="alert-box alert-warning">
                      <i className="fa-solid fa-location-dot"></i>
                      <div>
                        <strong>
                          Your Lifejacket:
                        </strong>
                        Galley locker.
                        <strong>
                          Immersion Suit:
                        </strong>
                        Cabin locker.
                        <strong>
                          Muster Station:
                        </strong>
                        Lifeboat No.2, Boat Deck Starboard Side.
                        <strong>
                          Emergency Food Box:
                        </strong>
                        Pantry top shelf, sealed container.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-aialerts' ? ' active' : ''}`} id="s-aialerts">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-robot"></i>
                    AI Alerts
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-robot"></i>
                    <div>
                      <strong>
                        GalleyDex AI:
                      </strong>
                      Food safety alerts, provision reminders, and compliance notifications.
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Time
                        </th>
                        <th>
                          Level
                        </th>
                        <th>
                          Alert
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          19-Jun 06:00
                        </td>
                        <td>
                          <span className="status status-danger">
                            Critical
                          </span>
                        </td>
                        <td>
                          <strong>
                            5 STCW certificates expired:
                          </strong>
                          BST, PSC, AFF, MFA, ISPS all expired early 2025. Flag to Master and company HR for renewal at next crew change.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          19-Jun 05:30
                        </td>
                        <td>
                          <span className="status status-warning">
                            Warning
                          </span>
                        </td>
                        <td>
                          <strong>
                            Low stock alert:
                          </strong>
                          Fresh vegetables (2 days), eggs (2 days), milk (3 days), bread flour (4 days). Submit provision order to Master before 20-Jun 1200.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          19-Jun 05:00
                        </td>
                        <td>
                          <span className="status status-info">
                            Reminder
                          </span>
                        </td>
                        <td>
                          <strong>
                            Shanghai arrival 21-Jun:
                          </strong>
                          Prepare detailed provision order. Coordinate with agent for Halal meat supplier. Check if fresh produce market available near port.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun 18:00
                        </td>
                        <td>
                          <span className="status status-info">
                            Info
                          </span>
                        </td>
                        <td>
                          <strong>
                            Weekly food waste:
                          </strong>
                          2.4 kg/day average — within MARPOL target (3 kg). Good job on waste reduction.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          18-Jun 06:00
                        </td>
                        <td>
                          <span className="status status-warning">
                            Warning
                          </span>
                        </td>
                        <td>
                          <strong>
                            Dishwasher DEF-G-012:
                          </strong>
                          Reported unusual noise. C/E team scheduled repair for Shanghai alongside. Use manual washing until fixed.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          17-Jun 12:00
                        </td>
                        <td>
                          <span className="status status-info">
                            Info
                          </span>
                        </td>
                        <td>
                          <strong>
                            Crew feedback:
                          </strong>
                          BBQ ribs dinner rated "Excellent" by crew. Consider adding to regular rotation.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-settings' ? ' active' : ''}`} id="s-settings">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-cog"></i>
                    Settings
                  </h3>
                  <div className="ca"></div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <h4 style={{ marginBottom: '14px', fontSize: '14px' }}>
                    My Profile
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Name
                      </label>
                      <input type="text" value="Santos, Miguel" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Rank
                      </label>
                      <input type="text" value="Chief Cook" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Employee ID
                      </label>
                      <input type="text" value="EMP-PHL-2018-0234" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Nationality
                      </label>
                      <input type="text" value="Filipino" readOnly />
                    </div>
                  </div>
                  <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>
                    Vessel
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Vessel
                      </label>
                      <input type="text" value="MV Pacific Voyager" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        IMO
                      </label>
                      <input type="text" value="9876543" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Flag
                      </label>
                      <input type="text" value="Panama" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Class
                      </label>
                      <input type="text" value="Lloyd's Register" readOnly />
                    </div>
                  </div>
                  <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>
                    Duty
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Work Hours
                      </label>
                      <input type="text" value="0500-1900 (14h, 1h break)" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Department
                      </label>
                      <input type="text" value="Catering / Hotel" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Reports To
                      </label>
                      <input type="text" value="Master — Capt. Anderson" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Responsibility
                      </label>
                      <input type="text" value="Galley Management, Meal Planning, Provisions, HACCP" readOnly />
                    </div>
                  </div>
                  <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>
                    My Staff
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Steward
                      </label>
                      <input type="text" value="Garcia, Jose (Filipino)" readOnly />
                    </div>
                    <div className="form-group">
                      <label>
                        Messman
                      </label>
                      <input type="text" value="Reyes, Marco (Filipino)" readOnly />
                    </div>
                  </div>
                  <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>
                    Notifications
                  </h4>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Provision low stock alerts
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Temperature exceedance alarms
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    HACCP inspection reminders
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Certificate expiry warnings (90 days)
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Menu approval notifications
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    Food waste target alerts
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" checked />
                    MARPOL zone change alerts
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-save"></i>
                      Save Settings
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={`modal${portalHandlers.activeModal === 'm-success' ? ' active' : ''}`} id="m-success">
            <div className="modal-overlay"></div>
            <div className="modal-content">
              <h3>
                <i className="fa-solid fa-check-circle" style={{ color: 'var(--gn)', fontSize: '28px' }}></i>
                Submitted Successfully
              </h3>
              <p style={{ textAlign: 'center', color: 'var(--text2)' }}>
                Your submission has been recorded. You will be notified when it is reviewed.
              </p>
              <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
                <button className="btn btn-outline">
                  Close
                </button>
              </div>
            </div>
          </div>
          <div className={`modal${portalHandlers.activeModal === 'm-vieworder' ? ' active' : ''}`} id="m-vieworder">
            <div className="modal-overlay"></div>
            <div className="modal-content">
              <h3>
                <i className="fa-solid fa-cart-shopping" style={{ color: 'var(--brand)', fontSize: '28px' }}></i>
                Provision Order — PROV-026-018
              </h3>
              <div style={{ marginBottom: '12px' }}>
                <strong>
                  Port:
                </strong>
                Shanghai &nbsp;&nbsp;
                <strong>
                  Date:
                </strong>
                18-Jun-2026 &nbsp;&nbsp;
                <strong>
                  Status:
                </strong>
                <span className="status status-warning">
                  Pending Master Approval
                </span>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>
                      Category
                    </th>
                    <th>
                      Items
                    </th>
                    <th>
                      Qty
                    </th>
                    <th>
                      Est. Cost
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      Fresh Vegetables
                    </td>
                    <td>
                      Mixed seasonal
                    </td>
                    <td>
                      80 kg
                    </td>
                    <td>
                      $320
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Fresh Fruit
                    </td>
                    <td>
                      Assorted
                    </td>
                    <td>
                      40 kg
                    </td>
                    <td>
                      $200
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Eggs
                    </td>
                    <td>
                      Chicken eggs
                    </td>
                    <td>
                      300 pcs
                    </td>
                    <td>
                      $90
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Milk (UHT)
                    </td>
                    <td>
                      Full cream
                    </td>
                    <td>
                      30 ltr
                    </td>
                    <td>
                      $60
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Chicken
                    </td>
                    <td>
                      Whole & portions
                    </td>
                    <td>
                      30 kg
                    </td>
                    <td>
                      $240
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Beef
                    </td>
                    <td>
                      Assorted cuts
                    </td>
                    <td>
                      20 kg
                    </td>
                    <td>
                      $400
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Pork
                    </td>
                    <td>
                      Chops & mince
                    </td>
                    <td>
                      15 kg
                    </td>
                    <td>
                      $180
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Fish/Seafood
                    </td>
                    <td>
                      Fillet & prawns
                    </td>
                    <td>
                      15 kg
                    </td>
                    <td>
                      $300
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Halal Meat
                    </td>
                    <td>
                      Chicken & beef
                    </td>
                    <td>
                      8 kg
                    </td>
                    <td>
                      $120
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Flour
                    </td>
                    <td>
                      Bread flour
                    </td>
                    <td>
                      20 kg
                    </td>
                    <td>
                      $30
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Dry Goods
                    </td>
                    <td>
                      Oil, sugar, pasta, cans
                    </td>
                    <td>
                      Assorted
                    </td>
                    <td>
                      $350
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Spices & Condiments
                    </td>
                    <td>
                      Soy sauce, fish sauce, etc.
                    </td>
                    <td>
                      Assorted
                    </td>
                    <td>
                      $80
                    </td>
                  </tr>
                </tbody>
              </table>
              <div style={{ textAlign: 'right', marginTop: '10px', fontWeight: '600', fontSize: '14px' }}>
                Estimated Total: $2,370
              </div>
              <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
                <button className="btn btn-outline">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
);

export default CookStewardPortalMainArea;
