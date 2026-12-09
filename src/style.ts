var styleElement = document.createElement('style');

styleElement.textContent = `
a.included-in-baseline,
a.included-in-baseline:hover {
  color: #ddd;
  text-decoration: line-through;
}

.nowrap {
  white-space: nowrap;
}

#_1_WAR_osbpatcherportlet_liferayVersion,
#_1_WAR_osbpatcherportlet_patcherProductVersionId,
#_1_WAR_osbpatcherportlet_patcherProjectVersionId {
  width: fit-content;
}

textarea[inputcssclass="osb-patcher-input-wide"],
textarea[maxlength="2000000"] {
  min-height: 10vh;
  min-width: 60vw;
  height: auto !important;
  field-sizing: content;
}

p[inputcssclass="osb-patcher-input-wide"] {
  display: inline-block;
  padding: 4px 6px;
  margin-right: 5px;
  width: 60em;
}

select#_1_WAR_osbpatcherportlet_statusFilter {
  width: auto;
}

.control-group.field-wrapper .table,
.control-group.input-select-wrapper .table,
.control-group.input-String-wrapper .table,
.control-group.input-text-wrapper .table {
  margin-bottom: 0.5em;
}

#security-fixes .show-details,
#ticket-suggestions .show-details {
  background-color: #fff;
  font-size: x-small;
  line-height: 0.5em;
  text-align: right;
}

.compact .verbose,
.verbose .compact {
  display: none !important;
}

th.branch-type,
th.branch-type a {
  font-weight: bold;
  width: 5em;
}

.control-group.field-wrapper,
.control-group.input-select-wrapper,
.control-group.input-String-wrapper,
.control-group.input-text-wrapper {
  display: flex;
  margin-bottom: 0.1em;
}

.control-group .control-group.field-wrapper,
.control-group .control-group.input-select-wrapper,
.control-group .control-group.input-String-wrapper,
.control-group .control-group.input-text-wrapper,
.popover .control-group.field-wrapper,
.popover .control-group.input-select-wrapper,
.popover .control-group.input-String-wrapper,
.popover .control-group.input-text-wrapper {
  display: block;
}

#toggle_id_patcher_fix_searchadvancedBodyNode .control-group.field-wrapper,
#toggle_id_patcher_fix_searchadvancedBodyNode .control-group.input-select-wrapper,
#toggle_id_patcher_fix_searchadvancedBodyNode .control-group.input-String-wrapper,
#toggle_id_patcher_fix_searchadvancedBodyNode .control-group.input-text-wrapper {
  display: block;
}

.patcher-form-row {
  display: grid !important;
  grid-template-columns: max-content minmax(0, 1fr);
  align-items: start;
  justify-items: start;
  margin-bottom: 12px !important;
  row-gap: 12px;
}

.patcher-form-row > * {
  grid-column: 2;
  margin: 0 !important;
}

.patcher-inline-fields {
  align-items: center;
  column-gap: 5px;
  display: inline-flex;
  flex-wrap: wrap;
}

.patcher-form-row > textarea {
  box-sizing: border-box;
}

.patcher-form-row > .patcher-form-label {
  grid-column: 1;
  grid-row: 1;
}

a[href*="https://grow.liferay.com/"] {
  padding-left: 0.5em;
}

a[href*="https://test-5-2.liferay.com/"] {
  padding-right: 0.5em;
}

a[href*="http://files.liferay.com/"],
a[href*="https://files.liferay.com/"] {
  font-size: x-large;
}

.control-group.field-wrapper .control-label,
.control-group.input-select-wrapper .control-label,
.control-group.input-String-wrapper .control-label,
.control-group.input-text-wrapper .control-label {
  font-weight: bold;
  min-width: 20em;
  width: 20em;
}

#security-fixes dl {
  margin-block-start: 0em;
  margin-block-end: 0em;
  margin-bottom: 0px;
}

/**
 * http://vrl.cs.brown.edu/color
 * 4 colors, lightness between 25 and 85, add alpha of 0.3
 */

tr.qa-analysis-needed.version-6210 td {
  background-color: rgba(79,140,157,0.3) !important;
}

tr.qa-analysis-needed.version-7010 td {
  background-color: rgba(75,214,253,0.3) !important;
}

tr.qa-analysis-needed.version-7110 td {
  background-color: rgba(101,52,102,0.3) !important;
}

tr.qa-analysis-needed.version-7210 td {
  background-color: rgba(131,236,102,0.3) !important;
}

tr.qa-analysis-unneeded {
  opacity: 0.3;
}

.shortened-content {
  margin: 0.5em !important;
}

.shortened-content .fix-item::before {
  content: ', ';
}

.shortened-content .fix-item a {
  white-space: nowrap;
}

/* Bulk Search Table Styles */
.bulk-search-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
}

.bulk-search-table th,
.bulk-search-table td {
  padding: 8px;
  border: 1px solid #ddd;
}

.bulk-search-table thead tr {
  background-color: #f2f2f2;
  text-align: left;
}

.bulk-search-ticket {
  font-weight: bold;
}

.bulk-search-ticket-name {
  white-space: nowrap;
}

/* Badges matching lsv_checker.html, scoped so they don't collide with the
   portal's own Bootstrap label styles */
.bulk-search-table .label {
  border-radius: 0.25em;
  color: #fff;
  display: inline;
  font-size: 75%;
  font-weight: bold;
  padding: 0.2em 0.6em 0.3em;
  text-shadow: none;
  white-space: nowrap;
}

.bulk-search-table .label-danger { background-color: #d9534f; }
.bulk-search-table .label-default { background-color: #777; }
.bulk-search-table .label-success { background-color: #5cb85c; }
.bulk-search-table .label-warning { background-color: #f0ad4e; }
.bulk-search-table .label-conflict { background-color: #c0392b; }

.bulk-search-requested {
  white-space: nowrap;
}

.bulk-search-resolution {
  white-space: nowrap;
}

/* The selected version already includes the fix, so the bulk hotfix
   doesn't need it */
.bulk-search-row-unneeded td {
  background-color: #f7f7f7;
  color: #999;
  opacity: 0.6;
}

/* Patcher hit a conflict rebasing the fix onto the selected version */
.bulk-search-row-conflict td {
  background-color: #fcf0e4;
}

.bulk-search-row-unmatched td {
  background-color: #fdf2f2;
}

.bulk-search-hotfix-tokens {
  margin-top: 15px;
}

.bulk-search-hotfix-tokens-heading {
  font-weight: bold;
  margin-bottom: 3px;
}

.bulk-search-hotfix-tokens-list {
  font-family: monospace;
  overflow-wrap: anywhere;
}

.bulk-search-hotfix-tokens-none {
  color: #999;
  font-family: inherit;
  font-style: italic;
}

/* Available on Baselines: one line per release line, with a square for
   each patch level in it */
.bulk-search-line {
  align-items: baseline;
  display: flex;
  gap: 0.5em;
  margin: 0.15em 0;
}

.bulk-search-line-name {
  flex: 0 0 4.5em;
  font-family: monospace;
  white-space: nowrap;
}

/* The squares never shrink to make room for the summary, so they wrap at the
   same place (every 30 squares) and line up from row to row, no matter how
   long the badge and text after them are */
.bulk-search-squares {
  display: flex;
  flex: 0 0 auto;
  flex-wrap: wrap;
  gap: 2px;
  max-width: calc(30 * 12px - 2px);
}

.bulk-search-line-summary {
  flex: 1 1 auto;
  min-width: 0;
}

.bulk-search-square {
  background-color: #e4e4e4;
  border: 1px solid #ccc;
  box-sizing: border-box;
  display: inline-block;
  height: 10px;
  width: 10px;
}

.bulk-search-square-hotfix {
  background-color: #337ab7;
  border-color: #2e6da4;
}

.bulk-search-square-released {
  background-color: #5cb85c;
  border-color: #4cae4c;
}

.bulk-search-square-affected {
  background-color: #d9534f;
  border-color: #d43f3a;
}

a.bulk-search-square:hover {
  opacity: 0.7;
}

.bulk-search-square-selected {
  outline: 2px solid #f0ad4e;
  outline-offset: 1px;
}

.bulk-search-line-summary .bulk-search-status-text {
  display: inline;
  margin-top: 0;
}

.bulk-search-legend {
  color: #555;
  display: flex;
  flex-wrap: wrap;
  font-size: smaller;
  gap: 0.4em 1.25em;
  margin-top: 15px;
}

.bulk-search-line-count {
  color: #777;
  font-size: smaller;
  white-space: nowrap;
}

/* Print view: the coverage squares (and their legend) don't print well, so
   leave them out, and keep the row and badge colors */
@media print {
  #_145_navAccountControls,
  .bulk-search-squares,
  .bulk-search-legend,
  .bulk-search-print {
    display: none !important;
  }

  /* Don't append the URL after each link (Bootstrap's print styles) */
  a[href]:after,
  abbr[title]:after {
    content: none !important;
  }

  /* When printing from the bulk search print link, only show the results:
     hide everything that isn't the results or one of its ancestors */
  body.bulk-search-printing .bulk-search-print-ancestor > :not(.bulk-search-print-ancestor):not(#bulk-search-results) {
    display: none !important;
  }

  body.bulk-search-printing .bulk-search-print-ancestor {
    border: none !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  .bulk-search-table .label,
  .bulk-search-table tr td {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}

/* Puts the fix versions or reason on its own line below the badge */
.bulk-search-status-text {
  display: block;
  margin-top: 0.3em;
  font-size: smaller;
}

/* Search panel of the lists (see enhanceSearchToggle) */
.patcher-search-panel,
.patcher-search-secondary {
  align-items: flex-end;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5em 1.25em;
}

.patcher-search-panel {
  margin: 0.5em 0 1em;
}

.patcher-search-secondary {
  border-top: 1px solid #eee;
  flex-basis: 100%;
  padding-top: 0.5em;
}

.patcher-search-panel .control-group,
.patcher-search-panel .control-group.patcher-form-row {
  display: block !important;
  margin: 0 !important;
}

.patcher-search-panel .control-group .control-label {
  display: block;
  font-weight: bold;
  margin-bottom: 0.2em;
  min-width: 0 !important;
  width: auto !important;
}

.patcher-search-panel input,
.patcher-search-panel select {
  margin-bottom: 0 !important;
}

.patcher-search-actions {
  align-items: center;
  display: flex;
  gap: 1em;
}

.patcher-search-advanced-link {
  font-size: 14px;
  margin-left: 1em;
  vertical-align: middle;
  white-space: nowrap;
}
`;

document.head.appendChild(styleElement);

if (document.location.pathname.indexOf('/create') != -1) {
  var createStyleElement = document.createElement('style');

  createStyleElement.textContent = `
#_1_WAR_osbpatcherportlet_patcherProductVersionId:not([data-liferay-version=""]) option {
  display: none;
}

#_1_WAR_osbpatcherportlet_patcherProductVersionId[data-liferay-version="6.x"] option[data-liferay-version="6.x"],
#_1_WAR_osbpatcherportlet_patcherProductVersionId[data-liferay-version="7.0"] option[data-liferay-version="7.0"],
#_1_WAR_osbpatcherportlet_patcherProductVersionId[data-liferay-version="7.1"] option[data-liferay-version="7.1"],
#_1_WAR_osbpatcherportlet_patcherProductVersionId[data-liferay-version="7.2"] option[data-liferay-version="7.2"],
#_1_WAR_osbpatcherportlet_patcherProductVersionId[data-liferay-version="7.3"] option[data-liferay-version="7.3"],
#_1_WAR_osbpatcherportlet_patcherProductVersionId[data-liferay-version="7.4"] option[data-liferay-version="7.4"],
#_1_WAR_osbpatcherportlet_patcherProductVersionId[data-liferay-version="Quarterly"] option[data-liferay-version="Quarterly"] {
  display: block;
}
`;

  document.head.appendChild(createStyleElement);
}