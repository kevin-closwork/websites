import { Helmet } from "react-helmet-async";

const courses = [
  {
    author: "Jordan Belfort",
    title: "El camino de la persuasión",
    href: "https://youtube.com/playlist?list=PLW3oLMA8v7nXvDJ_6HbEiF-_gFdfEk_si",
  },
  {
    author: "Alex Hormozi",
    title: "Ventas 101",
    href: "https://youtu.be/TZw_0ZN5QI8",
  },
  {
    author: "Alex Dey",
    title: "10 técnicas que multiplicarán tus ventas",
    href: "https://youtu.be/-i3F3q1qHuY",
  },
  {
    author: "Fernando Miralles",
    title: "Cómo vender cualquier cosa sin presionar",
    href: "https://youtu.be/gyURom8cjwk",
  },
  {
    author: "Margarita Pasos",
    title: "5 técnicas de los mejores vendedores",
    href: "https://youtu.be/osK3rxLTfu0",
  },
  {
    author: "Brian Tracy",
    title: "Psicología de ventas",
    href: "https://youtube.com/playlist?list=PL6QW2J-F55yFnJJfcwZ4CpUpIqfbwouGt",
  },
  {
    author: "Era Digital",
    title: "Maestría en gestión comercial",
    href: "https://youtu.be/wx4oOHraZws",
  },
] as const;

const CursosGratis = () => (
  <div className="cg">
    <Helmet>
      <title>7 cursos de ventas gratis | Closwork</title>
      <meta name="description" content="7 cursos de ventas gratis en YouTube para aplicar en tu empresa." />
      <link rel="canonical" href="https://closwork.com/cursosgratis" />
      <meta property="og:title" content="7 cursos de ventas gratis" />
      <meta property="og:description" content="Regalo de Navidad adelantado: 7 cursos de ventas gratis en YouTube." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://closwork.com/cursosgratis" />
    </Helmet>
    <style>{`
      .cg {
        min-height: 100vh;
        background: #ffffff;
        color: #0a0a0a;
        font-family: "Hanken Grotesk", "Helvetica Neue", Helvetica, Arial, sans-serif;
        line-height: 1.4;
        -webkit-font-smoothing: antialiased;
      }
      .cg * { box-sizing: border-box; }
      .cg .wrap { max-width: 520px; margin: 0 auto; padding: 40px 20px 56px; }
      .cg .tag {
        display: inline-block;
        font-size: 13px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase;
        color: #0a0a0a; background: #f2f2f2;
        padding: 6px 12px; border-radius: 999px; margin-bottom: 16px;
      }
      .cg h1 { font-size: 32px; line-height: 1.1; font-weight: 800; letter-spacing: -.02em; margin: 0; }
      .cg .sub { color: #5a5a5a; font-size: 16px; margin: 10px 0 28px; }
      .cg .list { display: grid; gap: 12px; list-style: none; margin: 0; padding: 0; }
      .cg .course {
        display: flex; align-items: center; gap: 14px;
        background: #f7f7f7; border: 1px solid #e6e6e6;
        border-radius: 16px; padding: 14px 16px;
        color: inherit; text-decoration: none;
        transition: transform .15s ease, background .15s ease, border-color .15s ease;
      }
      .cg .course:hover { background: #efefef; border-color: #0a0a0a; transform: translateY(-2px); }
      .cg .course:active { transform: scale(.98); }
      .cg .num {
        flex: none; width: 40px; height: 40px; border-radius: 12px;
        display: grid; place-items: center;
        background: #0a0a0a; color: #ffffff;
        font-weight: 800; font-size: 18px;
      }
      .cg .info { flex: 1; min-width: 0; }
      .cg .author { font-size: 13px; color: #5a5a5a; }
      .cg .title { font-size: 16px; font-weight: 700; margin-top: 2px; }
      .cg .arrow { flex: none; color: #5a5a5a; font-size: 20px; }
      .cg .cta {
        margin-top: 32px; padding: 24px 20px; text-align: center;
        background: #f7f7f7; border: 1px solid #e6e6e6; border-radius: 20px;
      }
      .cg .cta p { font-size: 18px; font-weight: 700; line-height: 1.3; margin: 0; }
      .cg .cta span { display: block; color: #5a5a5a; font-size: 14px; font-weight: 400; margin-top: 6px; }
      .cg .btn {
        display: block; margin-top: 18px;
        background: #0a0a0a; color: #ffffff;
        font-weight: 800; font-size: 17px; text-decoration: none;
        padding: 16px 20px; border-radius: 14px;
        transition: transform .15s ease, filter .15s ease;
      }
      .cg .btn:hover { filter: brightness(1.15); transform: translateY(-2px); }
      .cg footer { text-align: center; color: #5a5a5a; font-size: 13px; margin-top: 28px; }
      .cg footer a { color: #5a5a5a; }
    `}</style>
    <main className="wrap">
      <span className="tag">Regalo de Navidad adelantado 🎁</span>
      <h1>7 cursos de ventas gratis</h1>
      <p className="sub">Todos en YouTube. Guarda esta página y míralos con calma.</p>

      <ol className="list">
        {courses.map((course, index) => (
          <li key={course.href}>
            <a className="course" href={course.href} target="_blank" rel="noopener noreferrer">
              <div className="num">{index + 1}</div>
              <div className="info">
                <div className="author">{course.author}</div>
                <div className="title">{course.title}</div>
              </div>
              <div className="arrow">›</div>
            </a>
          </li>
        ))}
      </ol>

      <section className="cta">
        <p>
          Verlos es la parte fácil.
          <span>¿Quieres saber cómo aplicarlo en tu empresa?</span>
        </p>
        <a className="btn" href="https://closwork.com/webinar">
          Ver el webinar gratis
        </a>
      </section>

      <footer>
        Por <a href="https://closwork.com">Closwork</a>
      </footer>
    </main>
  </div>
);

export default CursosGratis;
