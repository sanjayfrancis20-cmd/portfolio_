const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // 1. Admin User
  const existingUser = await prisma.user.findFirst({ where: { username: 'admin' } });
  if (!existingUser) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await prisma.user.create({
      data: {
        username: 'admin',
        password: hashedPassword,
      },
    });
    console.log('Admin user created successfully (username: admin, password: admin123).');
  }

  // 2. Home Content
  await prisma.homeContent.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: 'Sanjay Francis',
      role: 'FULL STACK DEVELOPER',
      description: 'A skilled React developer with a strong portfolio, passionate about modern frontend tech. Collaborative and committed to quality—eager to contribute creativity and bring innovative ideas to life.',
      profileImageUrl: 'https://i.im.ge/2025/05/03/vtA0hz.1000060675.jpeg',
      resumePdfUrl: '/resume.pdf',
    },
  });
  console.log('Home content seeded.');

  // 3. Projects
  const projectCount = await prisma.project.count();
  if (projectCount === 0) {
    await prisma.project.createMany({
      data: [
        {
          title: 'User Directory',
          meta: 'React, Vite, Recharts, Tailwind CSS',
          tags: 'React,Vite,Dashboard',
          category: 'react fullstack',
          thumb: '/user-directory-thumb.png',
          live: 'https://user-dusky-one.vercel.app/',
          code: 'https://github.com/sanjayfrancis20-cmd/user.git',
        },
        {
          title: 'Expense Tracker',
          meta: 'React, CSS, Responsive',
          tags: 'React,Finance,Responsive',
          category: 'react',
          thumb: '/expense-tracker-thumb.png',
          live: 'https://money-tracker-phi-sable.vercel.app/',
          code: 'https://github.com/sanjayfrancis20-cmd/expense-tracker.git',
        },
        {
          title: 'E-commerce Storefront',
          meta: 'React, React Router, Context, Stripe',
          tags: 'React,Full-Stack',
          category: 'react fullstack',
          thumb: '/ecommerce-thumb.png',
          live: 'https://ecommerce-lime-six-67.vercel.app',
          code: 'https://github.com/sanjayfrancis20-cmd/ecommerce',
        },
        {
          title: 'Party Menu',
          meta: 'HTML, CSS, JavaScript, Responsive',
          tags: 'HTML,CSS,Responsive',
          category: 'ui html css',
          thumb: '/menu-thumb.png',
          live: 'https://menu-sand-two.vercel.app',
          code: 'https://github.com/sanjayfrancis20-cmd/menu.git',
        },
      ],
    });
    console.log('Projects seeded.');
  }

  // 4. Resume - Education
  const educationCount = await prisma.education.count();
  if (educationCount === 0) {
    await prisma.education.createMany({
      data: [
        {
          year: '2025',
          head: 'Full Stack Developer',
          company: 'Online courses platform',
          description: 'Certified courses',
        },
        {
          year: '2021',
          head: 'Master of Chemistry',
          company: "St. Joseph's College",
          description: 'Tiruchirappalli',
        },
        {
          year: '2018',
          head: 'Bachelor of Chemistry',
          company: "St. Joseph's College",
          description: 'Tiruchirappalli',
        },
      ],
    });
    console.log('Education timeline seeded.');
  }

  // 5. Resume - Skills
  const skillsCount = await prisma.skill.count();
  if (skillsCount === 0) {
    await prisma.skill.createMany({
      data: [
        {
          name: 'HTML5',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
          link: 'https://certificates.ccbp.in/intensive/static-website?id=OXKMJMPBRH',
        },
        {
          name: 'CSS3',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
          link: 'https://certificates.ccbp.in/intensive/responsive-website?id=GSVRCGGZYO',
        },
        {
          name: 'JavaScript',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
          link: 'https://certificates.ccbp.in/intensive/dynamic-web-application?id=RMWDVTZHUN',
        },
        {
          name: 'MySQL',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
          link: 'https://certificates.ccbp.in/intensive/introduction-to-databases?id=ZUTYSXFZNO',
        },
        {
          name: 'Node.js',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
          link: 'https://certificates.ccbp.in/intensive/node-js?id=FTWMYNXTAF',
        },
        {
          name: 'React.js',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
          link: 'https://certificates.ccbp.in/intensive/react-js?id=SQZWOZTHEL',
        },
        {
          name: 'Python',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
          link: 'https://certificates.ccbp.in/intensive/programming-foundations?id=XWCPTTFFTI',
        },
        {
          name: 'ES6',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
          link: 'https://certificates.ccbp.in/intensive/javascript-essentials?id=ZAODECMJDK',
        },
      ],
    });
    console.log('Skills seeded.');
  }

  // 6. Resume - About Me
  const aboutMeCount = await prisma.aboutMe.count();
  if (aboutMeCount === 0) {
    const aboutItems = [
      { key: 'Name', value: 'Sanjay Francis' },
      { key: 'Gender', value: 'Male' },
      { key: 'Age', value: '28 Years old' },
      { key: 'Status', value: 'Single' },
      { key: 'City', value: 'Trichy' },
      { key: 'Nationality', value: 'Indian' },
      { key: 'Full time', value: 'Available' },
      { key: 'Phone', value: '(+91) 63804 27622' },
      { key: 'Email', value: 'sanjayfrancis20@gmail.com' },
      { key: 'Languages', value: 'Tamil, English' },
    ];
    for (const item of aboutItems) {
      await prisma.aboutMe.upsert({
        where: { key: item.key },
        update: { value: item.value },
        create: item,
      });
    }
    console.log('About Me info seeded.');
  }

  // 7. Contact Info
  await prisma.contactInfo.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      phone: '(+91) 63804 27622',
      email: 'sanjayfrancis20@gmail.com',
      address: '172/16 Anbu Nagar, 13th Cross,\nCrawford, Trichy - 12',
    },
  });
  console.log('Contact Info seeded.');

  // 8. Rich Document Example
  const docCount = await prisma.richDocument.count();
  if (docCount === 0) {
    await prisma.richDocument.create({
      data: {
        title: 'Project Documentation & Mathematical Modeling',
        description: 'An overview of physics models and nested task management structure within modern web apps.',
        content: `# Mathematical Modeling and App Structures

Welcome to the dynamic documentation page! This document demonstrates rich text support including paragraphs, nested lists, markdown tables, and complex LaTeX mathematical equations.

## 1. Mathematical Formulations

To define our developer output, we use a simple linear progression model:

Let the project value $V(t)$ be defined by:
$$V(t) = V_0 + \\int_{0}^{t} \\left( \\alpha P(s) + \\beta E(s) \\right) ds$$

Where:
* $V_0$ is the initial baseline project value.
* $P(s)$ is the productivity index of the developers.
* $E(s)$ is the efficiency coefficient of our team.
* $\\alpha, \\beta$ are weights.

We also model user engagement using a Sigmoid function:
$$f(x) = \\frac{1}{1 + e^{-x}}$$

Inline formulas like $x^2 + y^2 = z^2$ are supported seamlessly!

## 2. Structured Task Matrix (Nested Lists)

Here is a structured overview of the roadmap:
* **Phase 1: Project Setup**
  * Core backend modules setup
    * Setup SQLite and Prisma schemas
    * Connect routes to models
  * Prepare next.js templates
* **Phase 2: Security Integrations**
  * Implement authentication middleware
  * Setup JWT storage and local encryption

## 3. Technology Evaluation (Tables)

Below is a comparison table of key libraries utilized:

| Library Name | Primary Purpose | Load Overhead | Customizability |
| :--- | :--- | :--- | :--- |
| **Next.js** | Admin Dashboard App | Low (SSR/ISR) | High |
| **Prisma** | Database ORM | Medium | Very High |
| **KaTeX** | Math Formula Rendering | Minimal | High |
| **Redux Toolkit** | CMS State Management | Low | High |

This content is loaded directly from our SQLite database via the Express.js APIs.`,
      },
    });
    console.log('Rich document seeded.');
  }

  console.log('Seeding complete!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
