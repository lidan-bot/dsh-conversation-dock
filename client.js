window.__ModuleLoader__.load({
  id: '@local/dsh-conversation-dock',
  factory(require) {
    const React = require('react')
    const { useEffect, useId, useMemo, useRef, useState } = React
    const h = React.createElement

    const NS = 'paperDock'
    const VISITS_KEY = 'dsh.paperDock.visits.v1'
    const VISIT_LIMIT = 8
    const COLLAPSED_RUNNING = 2

    const zh = {
      'action.continue': '继续刚才的对话',
      'action.previous': '上一个对话',
      'dock.label': '对话坞',
      'pill.pinned': '常驻',
      'pill.running': '运行中',
      'elapsed.underMinute': '不到 1 分钟',
      'elapsed.minutes': '{n} 分钟',
      'elapsed.hours': '{n} 小时',
      'elapsed.hoursMinutes': '{n} 小时 {m} 分钟',
      'running.count': '{n} 个对话正在运行',
      'running.others': '另有 {n} 个对话正在运行',
      'running.all': '全部',
      'running.less': '收起',
      'running.badge': '运行中',
      'running.region': '正在运行的对话',
      'activity.thinking': '正在思考',
      'activity.tool': '正在调用工具',
      'activity.executing': '正在执行工具',
      'activity.replying': '正在回复',
      'activity.continuing': '正在继续处理',
      'activity.retrying': '正在重试',
      'activity.team': '正在协作',
      'activity.default': '正在运行',
      'workspace.ungrouped': '未分组',
      'fallback.untitled': '未命名对话',
      'time.now': '刚刚',
      'time.minutes': '{n} 分钟前',
      'time.hours': '{n} 小时前',
      'time.days': '{n} 天前',
      'aria.continue': '继续刚才的对话：{title}，{workspace}，{when}，{status}',
      'aria.previous': '返回上一个对话：{title}，{workspace}，{when}，{status}',
      'aria.openRunningWithTime': '打开正在运行的对话：{title}，{workspace}，已运行 {time}，{activity}',
      'aria.openRunningNoTime': '打开正在运行的对话：{title}，{workspace}，{activity}',
      'aria.showAll': '展开全部运行中的对话',
      'aria.showLess': '收起运行中的对话',
      'rail.label': '对话坞',
      'rail.visual': '对话坞',
      'rail.ariaRunning': '展开对话坞，有 {n} 个对话正在运行',
      'error.openFailed': '打不开这个对话，它可能已被移除或当前不可访问。',
    }

    const en = {
      'action.continue': 'Continue conversation',
      'action.previous': 'Previous conversation',
      'dock.label': 'Conversation dock',
      'pill.pinned': 'Always',
      'pill.running': 'Running',
      'elapsed.underMinute': 'under a minute',
      'elapsed.minutes': '{n} min',
      'elapsed.hours': '{n} hr',
      'elapsed.hoursMinutes': '{n} hr {m} min',
      'running.count': '{n} running',
      'running.others': '{n} more running',
      'running.all': 'All',
      'running.less': 'Less',
      'running.badge': 'Running',
      'running.region': 'Running conversations',
      'activity.thinking': 'Thinking',
      'activity.tool': 'Using a tool',
      'activity.executing': 'Running a tool',
      'activity.replying': 'Replying',
      'activity.continuing': 'Continuing',
      'activity.retrying': 'Retrying',
      'activity.team': 'Coordinating',
      'activity.default': 'Running',
      'workspace.ungrouped': 'Ungrouped',
      'fallback.untitled': 'Untitled conversation',
      'time.now': 'just now',
      'time.minutes': '{n} min ago',
      'time.hours': '{n} hr ago',
      'time.days': '{n} d ago',
      'aria.continue': 'Continue conversation: {title}, {workspace}, {when}, {status}',
      'aria.previous': 'Back to previous conversation: {title}, {workspace}, {when}, {status}',
      'aria.openRunningWithTime': 'Open running conversation: {title}, {workspace}, running for {time}, {activity}',
      'aria.openRunningNoTime': 'Open running conversation: {title}, {workspace}, {activity}',
      'aria.showAll': 'Show all running conversations',
      'aria.showLess': 'Collapse running conversations',
      'rail.label': 'Conversation dock',
      'rail.visual': 'Dock',
      'rail.ariaRunning': 'Expand the conversation dock, {n} running',
      'error.openFailed': 'Could not open this conversation. It may have been removed or is no longer accessible.',
    }

    const CSS = `
      .pdk-shell {
        flex: 1 1 auto;
        min-width: 0;
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .pdk-shell > button { width: 100%; }
      .pdk-dock {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
        width: 100%;
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
        text-align: left;
        box-sizing: border-box;
      }
      .pdk-dock *,
      .pdk-dock *::before,
      .pdk-dock *::after { box-sizing: border-box; }
      .pdk-recent {
        position: relative;
        isolation: isolate;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        width: 100%;
        min-width: 0;
        margin: 0;
        padding: 10px 11px 9px 12px;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 25%, var(--dsw-alias-border-l2));
        border-radius: 12px;
        background:
          radial-gradient(130px 72px at 100% 0%, color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent), transparent 72%),
          linear-gradient(148deg,
            color-mix(in srgb, var(--dsw-alias-state-business-primary) 6%, var(--dsw-alias-bg-layer-1)) 0%,
            var(--dsw-alias-bg-layer-1) 57%,
            color-mix(in srgb, var(--dsw-alias-state-business-primary) 8%, var(--dsw-alias-bg-layer-2)) 100%);
        box-shadow:
          0 9px 22px -16px color-mix(in srgb, var(--dsw-alias-state-business-primary) 42%, transparent),
          0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent),
          inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-bg-layer-1) 85%, transparent);
        color: var(--dsw-alias-label-primary);
        font: inherit;
        text-align: left;
        cursor: pointer;
        overflow: hidden;
        appearance: none;
        -webkit-appearance: none;
        transition: border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;
      }
      .pdk-recent::before {
        content: "";
        position: absolute;
        left: 0;
        top: 18px;
        bottom: 18px;
        width: 3px;
        border-radius: 0 3px 3px 0;
        background: linear-gradient(180deg,
          color-mix(in srgb, var(--dsw-alias-state-business-primary) 88%, transparent),
          var(--dsw-alias-state-business-primary) 56%,
          color-mix(in srgb, var(--dsw-alias-state-business-primary) 55%, transparent));
        z-index: 2;
      }
      .pdk-recent::after {
        content: "";
        position: absolute;
        right: -34px;
        top: -46px;
        width: 122px;
        height: 122px;
        border-radius: 50%;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent);
        pointer-events: none;
        z-index: -1;
      }
      .pdk-recent:hover {
        border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 38%, var(--dsw-alias-border-l2));
        box-shadow:
          0 13px 24px -16px color-mix(in srgb, var(--dsw-alias-state-business-primary) 48%, transparent),
          0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent),
          inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-bg-layer-1) 85%, transparent);
        transform: translateY(-1px);
      }
      .pdk-recent:active { transform: translateY(0); }
      .pdk-recent:focus-visible,
      .pdk-running-row:focus-visible,
      .pdk-all:focus-visible {
        outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: 2px;
      }
      .pdk-recent-top {
        display: flex;
        align-items: center;
        min-width: 0;
        gap: 7px;
      }
      .pdk-return-mark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        width: 22px;
        height: 22px;
        border-radius: 7px;
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 13%, var(--dsw-alias-bg-layer-1));
        color: var(--dsw-alias-state-business-primary);
      }
      .pdk-return-mark svg { width: 13px; height: 13px; display: block; }
      .pdk-return-label {
        flex: 0 1 auto;
        min-width: 0;
        font-size: 12px;
        line-height: 1;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: var(--dsw-alias-state-business-primary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pdk-pill {
        margin-left: auto;
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 20px;
        padding: 0 6px;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 20%, transparent);
        border-radius: 6px;
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 7%, var(--dsw-alias-bg-layer-1));
        color: var(--dsw-alias-state-business-primary);
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.04em;
        line-height: 1;
        white-space: nowrap;
      }
      .pdk-pill-live {
        border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 32%, transparent);
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 11%, var(--dsw-alias-bg-layer-1));
        color: var(--dsw-alias-state-business-primary);
      }
      .pdk-pill-live .pdk-spinner { width: 10px; height: 10px; border-width: 1.3px; }
      .pdk-recent-title {
        display: block;
        min-width: 0;
        margin-top: 7px;
        font-size: 14px;
        line-height: 1.35;
        font-weight: 600;
        letter-spacing: -0.012em;
        color: var(--dsw-alias-label-primary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pdk-recent-meta {
        display: flex;
        align-items: center;
        min-width: 0;
        gap: 5px;
        margin-top: 5px;
        color: var(--dsw-alias-label-secondary);
        font-size: 11px;
        line-height: 1.2;
        letter-spacing: 0.01em;
      }
      .pdk-recent-meta svg { width: 12px; height: 12px; flex: 0 0 auto; opacity: 0.7; }
      .pdk-recent-workspace {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .pdk-recent-sep { flex: 0 0 auto; opacity: 0.45; }
      .pdk-recent-when { flex: 0 0 auto; white-space: nowrap; }
      .pdk-recent-go {
        margin-left: auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 75%, transparent);
        color: var(--dsw-alias-state-business-primary);
        box-shadow: 0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
      }
      .pdk-recent-go svg { width: 11px; height: 11px; opacity: 1; }
      .pdk-running {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
      }
      .pdk-running-head {
        display: flex;
        align-items: center;
        min-width: 0;
        height: 24px;
        padding: 0 3px;
      }
      .pdk-running-head .pdk-spinner { flex: 0 0 auto; width: 12px; height: 12px; border-width: 1.5px; }
      .pdk-running-label {
        min-width: 0;
        margin-left: 7px;
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1.2;
        letter-spacing: 0.025em;
        color: var(--dsw-alias-state-business-primary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pdk-all {
        margin-left: auto;
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        gap: 2px;
        margin: 0 -4px 0 6px;
        min-height: 24px;
        padding: 3px 4px;
        border: 0;
        border-radius: 5px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 11px;
        line-height: 1;
        cursor: pointer;
      }
      .pdk-all:hover { color: var(--dsw-alias-label-primary); }
      .pdk-all svg { width: 11px; height: 11px; display: block; opacity: 0.75; }
      .pdk-all-chev { transition: transform 140ms ease; }
      .pdk-all-chev.is-open { transform: rotate(90deg); }
      .pdk-running-list {
        display: flex;
        flex-direction: column;
        gap: 1px;
        min-width: 0;
      }
      .pdk-running-list.is-expanded {
        max-height: 190px;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: thin;
        padding-right: 1px;
      }
      .pdk-running-row {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        width: 100%;
        min-width: 0;
        margin: 0;
        padding: 7px 7px 7px 8px;
        border: 1px solid transparent;
        border-radius: 9px;
        background: transparent;
        color: var(--dsw-alias-label-primary);
        font: inherit;
        text-align: left;
        cursor: pointer;
        appearance: none;
        -webkit-appearance: none;
        transition: background-color 140ms ease, border-color 140ms ease;
      }
      .pdk-running-row:hover {
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 78%, transparent);
        border-color: var(--dsw-alias-border-l1);
      }
      .pdk-running-row:active {
        background: var(--dsw-alias-interactive-bg-hover);
      }
      .pdk-running-row .pdk-spinner { margin-top: 3px; flex: 0 0 auto; }
      .pdk-run-main {
        min-width: 0;
        flex: 1 1 auto;
      }
      .pdk-run-top {
        display: flex;
        align-items: center;
        gap: 7px;
        min-width: 0;
      }
      .pdk-run-title {
        min-width: 0;
        flex: 1 1 auto;
        font-size: 13px;
        font-weight: 600;
        line-height: 1.3;
        letter-spacing: -0.004em;
        color: var(--dsw-alias-label-primary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pdk-run-badge {
        flex: 0 0 auto;
        color: var(--dsw-alias-state-business-primary);
        font-size: 10px;
        font-weight: 600;
        line-height: 1.2;
        letter-spacing: 0.02em;
        white-space: nowrap;
      }
      .pdk-run-time {
        font-family: var(--dsw-font-family-code, ui-monospace, "SF Mono", Menlo, monospace);
        font-variant-numeric: tabular-nums;
        font-weight: 500;
        letter-spacing: 0;
      }
      .pdk-run-sub {
        display: block;
        min-width: 0;
        margin-top: 3px;
        font-size: 11px;
        line-height: 1.25;
        color: var(--dsw-alias-label-secondary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .pdk-spinner {
        display: inline-block;
        flex: 0 0 auto;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        border: 1.7px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 20%, transparent);
        border-top-color: var(--dsw-alias-state-business-primary);
        border-right-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 65%, transparent);
        transform: rotate(38deg);
        animation: pdk-spin 1.25s linear infinite;
      }
      .pdk-rail {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        width: 36px;
        height: 36px;
        margin: 0;
        padding: 0;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 24%, transparent);
        border-radius: var(--dsw-radius-md, 12px);
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 9%, transparent);
        color: var(--dsw-alias-state-business-primary);
        cursor: pointer;
        appearance: none;
        -webkit-appearance: none;
      }
      .pdk-rail:hover {
        background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 15%, transparent);
      }
      .pdk-rail:focus-visible {
        outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: 2px;
      }
      .pdk-rail svg { width: 18px; height: 18px; display: block; }
      .pdk-rail-badge {
        position: absolute;
        top: -4px;
        right: -4px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 16px;
        height: 16px;
        padding: 0 4px;
        border-radius: 8px;
        background: var(--dsw-alias-state-business-primary);
        color: var(--dsw-alias-bg-layer-1);
        font-family: var(--dsw-font-family-code, ui-monospace, "SF Mono", Menlo, monospace);
        font-size: 9px;
        font-weight: 600;
        line-height: 1;
      }
      .pdk-top-pill {
        position: fixed;
        top: 11px;
        left: 160px;
        z-index: 17;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 30px;
        margin: 0;
        padding: 0 9px 0 7px;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 26%, var(--dsw-alias-border-l2));
        border-radius: 10px;
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 88%, var(--dsw-alias-state-business-primary) 8%);
        box-shadow:
          0 4px 12px -8px color-mix(in srgb, var(--dsw-alias-state-business-primary) 34%, transparent),
          0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 11.5px;
        font-weight: 600;
        line-height: 1;
        letter-spacing: 0.02em;
        cursor: pointer;
        appearance: none;
        -webkit-appearance: none;
        -webkit-app-region: no-drag;
      }
      html[data-platform='darwin'][data-fullscreen] .pdk-top-pill { left: 92px; }
      .pdk-top-pill:hover {
        border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 42%, var(--dsw-alias-border-l2));
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 78%, var(--dsw-alias-state-business-primary) 12%);
      }
      .pdk-top-pill:focus-visible {
        outline: 2px solid var(--dsw-alias-state-business-primary);
        outline-offset: 2px;
      }
      .pdk-top-pill svg { width: 15px; height: 15px; color: var(--dsw-alias-state-business-primary); flex: 0 0 auto; }
      .pdk-top-count {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 17px;
        height: 17px;
        padding: 0 4px;
        border-radius: 9px;
        background: var(--dsw-alias-state-business-primary);
        color: var(--dsw-alias-bg-layer-1);
        font-family: var(--dsw-font-family-code, ui-monospace, "SF Mono", Menlo, monospace);
        font-size: 9px;
        font-weight: 600;
        letter-spacing: 0;
      }
      .pdk-error {
        padding: 6px 8px;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 26%, transparent);
        border-radius: 8px;
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);
        color: var(--dsw-alias-state-error-primary);
        font-size: 11px;
        line-height: 1.45;
      }
      @keyframes pdk-spin { to { transform: rotate(398deg); } }
      @media (prefers-reduced-motion: reduce) {
        .pdk-spinner { animation: none; }
        .pdk-recent, .pdk-running-row { transition: none; }
        .pdk-recent:hover { transform: none; }
      }
    `

    /** Read per-window viewing history. A window owns its own idea of "just now". */
    function readVisits() {
      try {
        const raw = window.sessionStorage.getItem(VISITS_KEY)
        if (raw === null) return []
        const parsed = JSON.parse(raw)
        if (!Array.isArray(parsed)) return []
        return parsed
          .filter(v => v !== null && typeof v === 'object' && typeof v.id === 'string' && Number.isFinite(v.at))
          .slice(0, VISIT_LIMIT)
      } catch (_error) {
        return []
      }
    }

    function writeVisits(visits) {
      try { window.sessionStorage.setItem(VISITS_KEY, JSON.stringify(visits)) } catch (_error) { /* private mode / quota */ }
    }

    function makeIcon(children, size) {
      return h('svg', {
        viewBox: '0 0 24 24',
        width: size,
        height: size,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: false,
      }, ...children)
    }

    function returnIcon() {
      return makeIcon([
        h('path', { key: 'a', d: 'M9 14 4 9l5-5' }),
        h('path', { key: 'b', d: 'M4 9h9a7 7 0 0 1 7 7v4' }),
      ], 13)
    }

    function arrowRightIcon() {
      return makeIcon([
        h('path', { key: 'a', d: 'M5 12h14M13 6l6 6-6 6' }),
      ], 11)
    }

    function folderIcon() {
      return makeIcon([
        h('path', { key: 'a', d: 'M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z' }),
      ], 12)
    }

    function chevronIcon() {
      return makeIcon([
        h('path', { key: 'a', d: 'm9 6 6 6-6 6' }),
      ], 11)
    }

    function baselineTitleOf(row, fallback) {
      if (row === undefined) return fallback
      const title = typeof row.displayTitle === 'string' ? row.displayTitle.trim() : ''
      if (title !== '') return title
      return fallback
    }

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'conversation-dock: dictionaries')

      function ConversationDockLayer(props) {
        const { wide, children, useSessions, useSessionStatus, useWorkspaces, usePanelInfo, useDocumentPortal } = props

        const list = useSessions(snapshot => snapshot)
        const status = useSessionStatus(snapshot => snapshot)
        const workspaces = useWorkspaces(snapshot => snapshot)
        const activePanelId = usePanelInfo(info => info.activePanelId)
        const Portal = useDocumentPortal()
        const runningListId = useId()
        const tr = ctx.locale.bind(NS)
        const fallbackTitle = tr('fallback.untitled')

        const [visits, setVisits] = useState(readVisits)
        const [expanded, setExpanded] = useState(false)
        const [clock, setClock] = useState(() => Date.now())
        const [openError, setOpenError] = useState(null)
        const runOrderRef = useRef(new Map())
        const runSeqRef = useRef(0)
        const visitStateRef = useRef(null)

        useEffect(() => {
          const timer = window.setInterval(() => { setClock(Date.now()) }, 1000)
          return () => { window.clearInterval(timer) }
        }, [])

        const archived = useMemo(() => new Set(workspaces.archivedSessionIds), [workspaces.archivedSessionIds])

        const isEligible = (id) => {
          const row = list.byId[id]
          if (row === undefined || row.blank === true) return false
          if (row.origin === 'side' || row.origin === 'subagent') return false
          if (archived.has(id)) return false
          return true
        }

        const mainViewIds = list.ids.filter(id => (
          isEligible(id) && (list.byId[id]?.retainedBy?.mainView ?? 0) > 0
        ))
        let currentId
        if (mainViewIds.length > 0) {
          currentId = visits.map(v => v.id).find(id => mainViewIds.includes(id)) ?? mainViewIds[0]
        }
        if (currentId === undefined) {
          // A retained fallback outside the Host list can still be the visible main view.
          const fallback = Object.values(list.byId).find(row => (
            (row.retainedBy?.mainView ?? 0) > 0 && isEligible(row.id)
          ))
          if (fallback !== undefined) currentId = fallback.id
        }

        const inConversation = activePanelId === null && currentId !== undefined

        useEffect(() => {
          const previous = visitStateRef.current
          visitStateRef.current = { currentId, inConversation }
          const now = Date.now()
          setVisits(older => {
            let next = older
            let changed = false
            if (previous === null) {
              if (currentId === undefined) return older
              const existing = older.find(v => v.id === currentId)
              if (older[0]?.id !== currentId) {
                next = [
                  { id: currentId, at: existing?.at ?? now },
                  ...older.filter(v => v.id !== currentId),
                ].slice(0, VISIT_LIMIT)
                changed = true
              }
            } else {
              const leftId = previous.currentId
              const leftConversation = leftId !== undefined && (
                leftId !== currentId || (previous.inConversation && !inConversation)
              )
              if (leftConversation) {
                const exists = next.some(v => v.id === leftId)
                next = next.map(v => v.id === leftId ? { ...v, at: now } : v)
                if (!exists) next = [...next, { id: leftId, at: now }]
                changed = true
              }
              if (currentId !== undefined) {
                const entered = previous.currentId !== currentId
                  || (!previous.inConversation && inConversation)
                if (entered) {
                  next = [
                    { id: currentId, at: now },
                    ...next.filter(v => v.id !== currentId),
                  ]
                  changed = true
                } else if (next[0]?.id !== currentId) {
                  const existing = next.find(v => v.id === currentId)
                  next = [
                    { id: currentId, at: existing?.at ?? now },
                    ...next.filter(v => v.id !== currentId),
                  ]
                  changed = true
                }
              }
            }
            if (!changed) return older
            next = next.slice(0, VISIT_LIMIT)
            writeVisits(next)
            return next
          })
        }, [currentId, inConversation])

        useEffect(() => {
          setOpenError(null)
        }, [currentId, activePanelId])

        const visibleVisits = visits.filter(v => isEligible(v.id))
        const featuredId = inConversation
          ? visibleVisits.find(v => v.id !== currentId)?.id
          : (currentId ?? visibleVisits[0]?.id)
        const featuredRow = featuredId === undefined ? undefined : list.byId[featuredId]
        const featuredAction = inConversation ? 'previous' : 'continue'
        const featuredAt = visits.find(v => v.id === featuredId)?.at ?? featuredRow?.updatedAt ?? clock

        const isRunning = (id) => {
          const row = list.byId[id]
          if (row === undefined) return false
          const state = status.get(id)
          return (state?.running ?? row.running) === true
        }

        const allRunning = list.ids.filter(id => isEligible(id) && isRunning(id))
        const runningSet = new Set(allRunning)

        // Track a stable display order for the lifetime of this page. Streaming
        // output updates the Host list, so sorting by updatedAt would make rows
        // move while the user is trying to click one.
        const order = runOrderRef.current
        for (const id of allRunning) {
          if (!order.has(id)) order.set(id, ++runSeqRef.current)
        }
        for (const id of [...order.keys()]) {
          if (!runningSet.has(id)) order.delete(id)
        }
        const sortedRunning = [...allRunning].sort((a, b) => (order.get(a) ?? 0) - (order.get(b) ?? 0))

        const featuredRunning = featuredId !== undefined && runningSet.has(featuredId)
        const currentRunningExcluded = inConversation && currentId !== undefined && runningSet.has(currentId)
        const visibleRunning = sortedRunning.filter(id => (
          !(featuredRunning && id === featuredId)
          && !(currentRunningExcluded && id === currentId)
        ))
        const headlineKey = (featuredRunning || currentRunningExcluded) ? 'running.others' : 'running.count'
        const shownRunning = expanded ? visibleRunning : visibleRunning.slice(0, COLLAPSED_RUNNING)
        const hasRunningOverflow = visibleRunning.length > COLLAPSED_RUNNING

        useEffect(() => {
          if (visibleRunning.length <= COLLAPSED_RUNNING && expanded) setExpanded(false)
        }, [visibleRunning.length, expanded])

        const workspaceLabel = (id) => {
          const item = workspaces.items.find(candidate => candidate.sessionIds.includes(id))
          if (item !== undefined) {
            const title = typeof item.title === 'string' ? item.title.trim() : ''
            if (title !== '') return title
            const part = item.path.split(/[\\/]/).filter(Boolean).at(-1)
            if (part !== undefined) return part
          }
          const row = list.byId[id]
          if (row?.cwd !== undefined && row.cwd !== '') {
            const part = row.cwd.split(/[\\/]/).filter(Boolean).at(-1)
            if (part !== undefined) return part
          }
          return tr('workspace.ungrouped')
        }

        const formatTime = (at) => {
          const seconds = Math.max(0, Math.floor((clock - at) / 1000))
          if (seconds < 60) return tr('time.now')
          const minutes = Math.floor(seconds / 60)
          if (minutes < 60) return tr('time.minutes', { n: minutes })
          const hours = Math.floor(minutes / 60)
          if (hours < 24) return tr('time.hours', { n: hours })
          return tr('time.days', { n: Math.floor(hours / 24) })
        }

        const formatElapsed = (start) => {
          const total = Math.max(0, Math.floor((clock - start) / 1000))
          const hours = Math.floor(total / 3600)
          const minutes = Math.floor((total % 3600) / 60)
          const seconds = total % 60
          const pad = (value) => String(value).padStart(2, '0')
          return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${pad(minutes)}:${pad(seconds)}`
        }

        // Screen-reader names should not tick every second. Use whole-minute
        // durations there while the visible timer stays precise.
        const formatSpokenElapsed = (start) => {
          const total = Math.max(0, Math.floor((clock - start) / 1000))
          if (total < 60) return tr('elapsed.underMinute')
          const minutes = Math.floor(total / 60)
          if (minutes < 60) return tr('elapsed.minutes', { n: minutes })
          const hours = Math.floor(minutes / 60)
          const remainder = minutes % 60
          return remainder === 0
            ? tr('elapsed.hours', { n: hours })
            : tr('elapsed.hoursMinutes', { n: hours, m: remainder })
        }

        const activityKeyFor = (type) => {
          if (type === 'assistant/live-chunk') return 'activity.replying'
          if (type === 'tool/call') return 'activity.tool'
          if (type === 'tool/result' || type === 'assistant/message' || type === 'step/end') return 'activity.continuing'
          if (type.startsWith('tool/') || type.startsWith('tool-')) return 'activity.executing'
          if (type.startsWith('team/') || type.startsWith('subagent/')) return 'activity.team'
          if (type === 'llm/retry' || type === 'llm/retry-started') return 'activity.retrying'
          if (type === 'step/start' || type === 'turn/start' || type === 'user/message') return 'activity.thinking'
          return 'activity.default'
        }

        /**
         * Best-effort live detail from the Session's already-retained event window.
         * Running Sessions are kept by the host's recent-view retention, so their
         * binding usually exists. Without one, the row still keeps its spinner and
         * status label rather than inventing a duration or an activity.
         */
        const runInfo = (id) => {
          let start
          let lastType
          try {
            const binding = ctx.sessions.binding(id)
            if (binding !== undefined) {
              const entries = binding.eventSource.getSnapshot().entries
              for (let index = entries.length - 1; index >= 0; index -= 1) {
                const entry = entries[index]
                if (lastType === undefined) {
                  lastType = entry.type === 'transient' ? 'assistant/live-chunk' : entry.event.type
                }
                if (entry.type !== 'event') continue
                const event = entry.event
                if (event.type === 'turn/start') {
                  start = event.time
                  break
                }
                if (event.type === 'turn/end') break
              }
            }
          } catch (_error) { /* a session can dispose between status and binding reads */ }
          return { start, activity: tr(activityKeyFor(lastType ?? '')) }
        }

        const openConversation = (sessionId) => {
          setOpenError(null)
          try {
            ctx.uiWorkspace.openSession(sessionId)
          } catch (error) {
            console.error('[conversation-dock] could not open conversation', sessionId, error)
            setOpenError(tr('error.openFailed'))
          }
        }

        const hasDock = featuredId !== undefined || visibleRunning.length > 0
        if (!hasDock) return children

        if (!wide) {
          const railLabel = allRunning.length > 0
            ? tr('rail.ariaRunning', { n: allRunning.length })
            : tr('rail.label')
          const darwinDesktop = typeof document !== 'undefined'
            && document.documentElement.getAttribute('data-platform') === 'darwin'
            && window.innerWidth >= 768
          if (darwinDesktop) {
            return h(React.Fragment, { key: 'conversation-dock-collapsed-shell' }, [
              h('style', { key: 'style' }, CSS),
              children,
              h(Portal, { key: 'portal' },
                h('button', {
                  type: 'button',
                  className: 'pdk-top-pill',
                  title: railLabel,
                  'aria-label': railLabel,
                  onClick: () => {
                    try { ctx.layout.toggleSidebar() } catch (_error) { /* layout may be disposing */ }
                  },
                }, [
                  h(React.Fragment, { key: 'icon' }, returnIcon()),
                  h('span', { key: 'label' }, tr('rail.visual')),
                  allRunning.length > 0
                    ? h('span', { className: 'pdk-top-count', key: 'count' }, String(allRunning.length))
                    : null,
                ]),
              ),
            ])
          }
          return h(React.Fragment, { key: 'conversation-dock-rail-shell' }, [
            h('style', { key: 'style' }, CSS),
            children,
            h('button', {
              type: 'button',
              className: 'pdk-rail',
              key: 'rail',
              title: railLabel,
              'aria-label': railLabel,
              onClick: () => {
                try { ctx.layout.toggleSidebar() } catch (_error) { /* layout may be disposing */ }
              },
            }, [
              returnIcon(),
              allRunning.length > 0
                ? h('span', { className: 'pdk-rail-badge', key: 'badge', 'aria-hidden': true }, String(allRunning.length))
                : null,
            ]),
          ])
        }

        const featuredTitle = baselineTitleOf(featuredRow, fallbackTitle)
        const featuredWorkspace = workspaceLabel(featuredId)
        const featuredWhen = formatTime(featuredAt)
        const featuredStatus = featuredRunning ? tr('pill.running') : tr('pill.pinned')
        const featuredAria = tr(featuredAction === 'previous' ? 'aria.previous' : 'aria.continue', {
          title: featuredTitle,
          workspace: featuredWorkspace,
          when: featuredWhen,
          status: featuredStatus,
        })

        const recentCard = featuredId === undefined ? null : h('button', {
          type: 'button',
          className: 'pdk-recent',
          title: featuredTitle,
          'aria-label': featuredAria,
          onClick: () => { openConversation(featuredId) },
        }, [
          h('span', { className: 'pdk-recent-top', key: 'top' }, [
            h('span', { className: 'pdk-return-mark', key: 'mark' }, returnIcon()),
            h('span', { className: 'pdk-return-label', key: 'label' }, tr(featuredAction === 'previous' ? 'action.previous' : 'action.continue')),
            featuredRunning
              ? h('span', { className: 'pdk-pill pdk-pill-live', key: 'status' }, [
                h('span', { className: 'pdk-spinner', 'aria-hidden': true, key: 'spin' }),
                h('span', { key: 'text' }, tr('pill.running')),
              ])
              : h('span', { className: 'pdk-pill', key: 'status' }, tr('pill.pinned')),
          ]),
          h('span', { className: 'pdk-recent-title', key: 'title' }, featuredTitle),
          h('span', { className: 'pdk-recent-meta', key: 'meta' }, [
            h(React.Fragment, { key: 'folder' }, folderIcon()),
            h('span', { className: 'pdk-recent-workspace', key: 'workspace' }, featuredWorkspace),
            h('span', { className: 'pdk-recent-sep', key: 'sep', 'aria-hidden': true }, '·'),
            h('span', { className: 'pdk-recent-when', key: 'when' }, featuredWhen),
            h('span', { className: 'pdk-recent-go', key: 'go', 'aria-hidden': true }, arrowRightIcon()),
          ]),
        ])

        const runningRows = shownRunning.map(id => {
          const row = list.byId[id]
          const title = baselineTitleOf(row, fallbackTitle)
          const info = runInfo(id)
          const elapsed = info.start === undefined ? null : formatElapsed(info.start)
          const spokenElapsed = info.start === undefined ? null : formatSpokenElapsed(info.start)
          const workspace = workspaceLabel(id)
          const rowAria = elapsed === null
            ? tr('aria.openRunningNoTime', { title, workspace, activity: info.activity })
            : tr('aria.openRunningWithTime', { title, workspace, time: spokenElapsed, activity: info.activity })
          return h('button', {
            type: 'button',
            className: 'pdk-running-row',
            key: id,
            title: title,
            'aria-label': rowAria,
            onClick: () => { openConversation(id) },
          }, [
            h('span', { className: 'pdk-spinner', 'aria-hidden': true, key: 'spin' }),
            h('span', { className: 'pdk-run-main', key: 'main' }, [
              h('span', { className: 'pdk-run-top', key: 'top' }, [
                h('span', { className: 'pdk-run-title', key: 'title' }, title),
                h('span', {
                  className: elapsed === null ? 'pdk-run-badge' : 'pdk-run-badge pdk-run-time',
                  key: 'badge',
                }, elapsed ?? tr('running.badge')),
              ]),
              h('span', { className: 'pdk-run-sub', key: 'sub' }, `${workspace} · ${info.activity}`),
            ]),
          ])
        })

        const allButton = hasRunningOverflow
          ? h('button', {
            type: 'button',
            className: 'pdk-all',
            'aria-expanded': expanded,
            'aria-controls': runningListId,
            'aria-label': tr(expanded ? 'aria.showLess' : 'aria.showAll'),
            onClick: () => { setExpanded(value => !value) },
          }, [
            h('span', { key: 'label' }, tr(expanded ? 'running.less' : 'running.all')),
            h('span', { key: 'chev', className: expanded ? 'pdk-all-chev is-open' : 'pdk-all-chev', 'aria-hidden': true }, chevronIcon()),
          ])
          : null

        const runningSection = visibleRunning.length === 0 ? null : h('div', {
          className: 'pdk-running',
          role: 'region',
          'aria-label': tr('running.region'),
          key: 'running',
        }, [
          h('div', { className: 'pdk-running-head', key: 'head' }, [
            h('span', { className: 'pdk-spinner', 'aria-hidden': true, key: 'spin' }),
            h('span', {
              className: 'pdk-running-label',
              key: 'label',
              'aria-live': 'polite',
              'aria-atomic': true,
            }, tr(headlineKey, { n: visibleRunning.length })),
            allButton,
          ]),
          h('div', {
            className: expanded ? 'pdk-running-list is-expanded' : 'pdk-running-list',
            key: 'list',
            id: runningListId,
          }, runningRows),
        ])

        return h('div', { className: 'pdk-shell', key: 'conversation-dock-shell' }, [
          h('style', { key: 'style' }, CSS),
          children,
          h('section', { className: 'pdk-dock', 'aria-label': tr('dock.label'), key: 'dock' }, [
            recentCard,
            runningSection,
            openError === null ? null : h('div', { className: 'pdk-error', role: 'alert', key: 'error' }, openError),
          ]),
        ])
      }

      ctx.slots.inject('sidebar.session.action', () => ctx.slots.register({
        name: 'sidebar.session.action',
        id: 'conversation-dock',
        order: 100,
        locale: NS,
      }, ConversationDockLayer))
    }

    return {
      inject: [
        'slots',
        'locale',
        'layout',
        'sessions',
        'workspaces',
        'uiWorkspace',
        'uiSession',
        'uiSession.sessionStatus',
      ],
      apply,
    }
  },
})
