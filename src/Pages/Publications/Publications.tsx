import { Fragment, useEffect } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Container, Link, Typography } from "@mui/material";
import { styled } from "@mui/system";
import { articles, talks, outreach, mentoring, ME } from "../../data/publications";
import type { Article, Item } from "../../data/publications";

const Page = styled("div")({
  backgroundColor: "#000",
  minHeight: "100vh",
  paddingTop: "60px",
  paddingBottom: "100px",
  color: "#fff",
});

const Row = styled(Box)({
  display: "grid",
  gridTemplateColumns: "88px 1fr",
  gap: "16px",
  padding: "18px 0",
  borderTop: "1px solid rgba(255, 255, 255, 0.08)",
  "@media (max-width:600px)": { gridTemplateColumns: "1fr", gap: "4px" },
});

const Year = styled(Typography)({
  fontFamily: "Nexa",
  fontSize: "15px",
  color: "rgba(255, 255, 255, 0.55)",
});

const RowTitle = styled(Typography)({
  fontFamily: "Avenir Next",
  fontSize: "17px",
  lineHeight: 1.4,
});

const Meta = styled(Typography)({
  fontFamily: "Avenir Next",
  fontSize: "14px",
  color: "rgba(255, 255, 255, 0.55)",
  marginTop: "4px",
});

const linkSx = { color: "inherit", textDecorationColor: "rgba(255,255,255,0.3)", "&:hover": { color: "#4caf50" } };

// "CANTALICE, JOSE RAMON B." -> "Cantalice, J. R. B."
const cap = (s: string) => s.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());
const short = (name: string) => {
  const [last, given = ""] = name.split(",").map((s) => s.trim());
  const initials = given.split(/\s+/).filter(Boolean).map((p) => p[0].toUpperCase() + ".").join(" ");
  return `${cap(last)}, ${initials}`;
};

const Authors = ({ list }: { list: string[] }) => {
  const meIdx = list.findIndex((a) => short(a) === short(ME));
  const head = list.slice(0, 3);
  const parts = head.map((a) => ({ text: short(a), me: a === list[meIdx] }));
  if (meIdx > 2) parts.push({ text: "…", me: false }, { text: short(list[meIdx]), me: true });
  const truncated = list.length > head.length + (meIdx > 2 ? 1 : 0);
  return (
    <Meta>
      {parts.map((p, i) => (
        <Fragment key={i}>
          {i > 0 && ", "}
          {p.me ? <Box component="span" sx={{ color: "#fff", fontWeight: 600 }}>{p.text}</Box> : p.text}
        </Fragment>
      ))}
      {truncated && ", et al."}
    </Meta>
  );
};

const ArticleRow = ({ a }: { a: Article }) => (
  <Row>
    <Year>{a.year}</Year>
    <Box>
      <RowTitle>
        <Link href={`https://doi.org/${a.doi}`} target="_blank" rel="noopener" sx={linkSx}>
          {a.title}
        </Link>
      </RowTitle>
      <Authors list={a.authors} />
      <Meta sx={{ fontStyle: "italic" }}>
        {a.journal}
        {a.volume && `, ${a.volume}`}
        {a.pages && `: ${a.pages}`}
        {a.status && <Box component="span" sx={{ fontStyle: "normal", color: "#4caf50" }}> · {a.status}</Box>}
      </Meta>
    </Box>
  </Row>
);

const ItemRow = ({ i }: { i: Item }) => (
  <Row>
    <Year>{i.yearLabel ?? i.year}</Year>
    <Box>
      <RowTitle>
        {i.url ? (
          <Link href={i.url} target="_blank" rel="noopener" sx={linkSx}>{i.title}</Link>
        ) : (
          i.title
        )}
      </RowTitle>
      <Meta>{i.venue}</Meta>
    </Box>
  </Row>
);

const Section = ({ title, count, children }: { title: string; count: number; children: React.ReactNode }) => (
  <Box sx={{ marginTop: "56px" }}>
    <Typography variant="h5" sx={{ fontFamily: "Nexa", marginBottom: "16px" }}>
      {title}
      <Box component="span" sx={{ color: "rgba(255,255,255,0.4)", fontSize: "0.7em", marginLeft: "10px" }}>{count}</Box>
    </Typography>
    {children}
  </Box>
);

const Publications = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Page>
      <Container maxWidth="md">
        <Link component={RouterLink} to="/" underline="hover" sx={{ color: "rgba(255,255,255,0.55)", fontSize: "14px" }}>
          ← Back
        </Link>
        <Typography variant="h2" sx={{ fontFamily: "Nexa", marginTop: "24px" }}>
          Publications
        </Typography>
        <Typography sx={{ fontFamily: "Avenir Next", color: "rgba(255,255,255,0.55)", marginTop: "12px" }}>
          Papers, talks, outreach and mentoring. Full record on{" "}
          <Link href="https://buscatextual.cnpq.br/buscatextual/visualizacv.do?id=K4447453D6" target="_blank" rel="noopener" sx={linkSx}>Lattes</Link>
          {" · "}
          <Link href="https://scholar.google.com/citations?user=WBGFXcUAAAAJ&hl=pt-BR" target="_blank" rel="noopener" sx={linkSx}>Google Scholar</Link>
          {" · "}
          <Link href="https://orcid.org/0000-0002-5800-8190" target="_blank" rel="noopener" sx={linkSx}>ORCID</Link>
        </Typography>

        <Section title="Journal articles" count={articles.length}>
          {articles.map((a) => <ArticleRow key={a.doi} a={a} />)}
        </Section>
        <Section title="Talks & presentations" count={talks.length}>
          {talks.map((i) => <ItemRow key={i.title + i.year} i={i} />)}
        </Section>
        <Section title="Outreach & events" count={outreach.length}>
          {outreach.map((i) => <ItemRow key={i.title + i.year} i={i} />)}
        </Section>
        <Section title="Mentoring" count={mentoring.length}>
          {mentoring.map((i) => <ItemRow key={i.title + i.year} i={i} />)}
        </Section>
      </Container>
    </Page>
  );
};

export default Publications;
