function DigestPanel({ result, loading }) {
  const { DigestMeta, ArticleList, EmptyState, ErrorNotice, SkeletonArticle, Button, Divider } = window.WeeklyDigestDesignSystem_6fb441;
  const slug = result.topic.slug;
  if (loading) return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(DigestMeta, { topicName: result.topic.name }), /* @__PURE__ */ React.createElement("div", { style: { marginTop: "var(--space-6)" } }, /* @__PURE__ */ React.createElement(SkeletonArticle, { count: 3 })));
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(
    DigestMeta,
    {
      topicName: result.topic.name,
      runDate: result.runDate,
      count: result.status === "ready" ? result.articles.length : void 0
    }
  ), /* @__PURE__ */ React.createElement(Divider, { spacing: "var(--space-5)" }), result.status === "ready" && /* @__PURE__ */ React.createElement(ArticleList, { articles: result.articles, topic: slug }), result.status === "empty" && /* @__PURE__ */ React.createElement(EmptyState, { detail: "The pipeline ran and found nothing new for " + result.topic.name.toLowerCase() + " this week." }), result.status === "error" && /* @__PURE__ */ React.createElement(ErrorNotice, { kind: result.error.kind, message: result.error.message }));
}
window.DigestPanel = DigestPanel;
function waitForDigestData() {
  return new Promise((resolve) => {
    if (window.__digestData) return resolve(window.__digestData);
    const id = setInterval(() => {
      if (window.__digestData) {
        clearInterval(id);
        resolve(window.__digestData);
      }
    }, 20);
  });
}
function DigestApp() {
  const { SiteHeader, TopicTabs, Button, IconButton, Tag } = window.WeeklyDigestDesignSystem_6fb441;
  const [topics, setTopics] = React.useState([]);
  const [slug, setSlug] = React.useState(null);
  const [digests, setDigests] = React.useState(null);
  const [loadToken, setLoadToken] = React.useState(0);
  React.useEffect(() => {
    let cancelled = false;
    waitForDigestData().then(({ TOPICS, loadAllDigests }) => {
      if (cancelled) return null;
      setTopics(TOPICS);
      setSlug((s) => s || TOPICS[0].slug);
      return loadAllDigests(loadToken > 0 ? { force: true } : void 0);
    }).then((result2) => {
      if (cancelled || !result2) return;
      setDigests(result2);
    }).catch((err) => {
      if (cancelled) return;
      console.error("Failed to load digest-data.js", err);
    });
    return () => {
      cancelled = true;
    };
  }, [loadToken]);
  React.useEffect(() => {
    window.lucide && window.lucide.createIcons();
  });
  function refresh() {
    setDigests(null);
    setLoadToken((k) => k + 1);
  }
  const result = digests && slug ? digests[slug] : null;
  const activeTopic = topics.find((t) => t.slug === slug);
  const themes = result && result.status === "ready" ? [...new Set(result.articles.flatMap((a) => a.themes))] : [];
  return /* @__PURE__ */ React.createElement("div", { style: { minHeight: "100vh", background: "var(--surface-page)" } }, /* @__PURE__ */ React.createElement(
    SiteHeader,
    {
      right: /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "var(--space-2)", alignItems: "center" } }, /* @__PURE__ */ React.createElement(Button, { variant: "ghost", size: "sm", onClick: refresh, iconLeft: /* @__PURE__ */ React.createElement("i", { "data-lucide": "rotate-cw", style: { width: 14, height: 14 } }) }, "Refresh"), /* @__PURE__ */ React.createElement("a", { href: "https://github.com/Mmittal04/MyPortfolio/tree/main/02-weekly-digest-pipeline", target: "_blank", rel: "noopener", style: { font: "var(--type-ui)", fontSize: "var(--text-xs)", color: "var(--text-secondary)" } }, "Source"))
    }
  ), /* @__PURE__ */ React.createElement("main", { style: { maxWidth: "var(--layout-max)", margin: "0 auto", padding: "var(--space-10) var(--layout-gutter) var(--space-24)" } }, /* @__PURE__ */ React.createElement("div", { style: { maxWidth: "var(--layout-reading)" } }, /* @__PURE__ */ React.createElement("h1", { style: { font: "var(--type-display)", fontSize: "var(--text-3xl)", color: "var(--text-primary)", margin: "0 0 var(--space-3)", letterSpacing: "var(--tracking-tight)" } }, "The week, summarised"), /* @__PURE__ */ React.createElement("p", { style: { font: "var(--type-body)", color: "var(--text-secondary)", margin: 0, maxWidth: "var(--measure-prose)" } }, "An automated pipeline reads the week's coverage across three topics, summarises each article, and pulls out the themes and entities that recur. Published every Sunday.")), topics.length > 0 && /* @__PURE__ */ React.createElement(TopicTabs, { topics, active: slug, onChange: setSlug, style: { marginTop: "var(--space-10)" } }), /* @__PURE__ */ React.createElement("div", { className: "cols", style: { display: "grid", gap: "var(--space-10)", alignItems: "start", marginTop: "var(--space-8)" } }, activeTopic && /* @__PURE__ */ React.createElement(
    DigestPanel,
    {
      result: result || { topic: activeTopic, status: "ready", runDate: null, articles: [], error: null },
      loading: !result
    }
  ), /* @__PURE__ */ React.createElement("aside", { style: { display: "grid", gap: "var(--space-6)" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { font: "var(--type-label)", letterSpacing: "var(--tracking-caps)", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "var(--space-3)" } }, "Recurring themes"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: "var(--space-2)" } }, themes.map((t) => /* @__PURE__ */ React.createElement(Tag, { key: t, tone: slug }, t)), result && themes.length === 0 && /* @__PURE__ */ React.createElement("span", { style: { font: "var(--type-ui)", fontSize: "var(--text-xs)", color: "var(--text-muted)" } }, "None this week")))))), /* @__PURE__ */ React.createElement("footer", { style: { borderTop: "1px solid var(--border-subtle)", background: "var(--surface-raised)" } }, /* @__PURE__ */ React.createElement("div", { style: {
    maxWidth: "var(--layout-max)",
    margin: "0 auto",
    padding: "var(--space-6) var(--layout-gutter)",
    display: "flex",
    justifyContent: "space-between",
    font: "var(--type-ui)",
    fontSize: "var(--text-xs)",
    color: "var(--text-muted)"
  } }, /* @__PURE__ */ React.createElement("span", null, "Maan's Weekly Digest"), /* @__PURE__ */ React.createElement("span", { style: { fontFamily: "var(--font-mono)" } }, "Generated from MyPortfolio / 02-weekly-digest-pipeline"))));
}
window.DigestApp = DigestApp;
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(DigestApp, null));
