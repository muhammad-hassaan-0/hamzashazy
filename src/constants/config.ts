type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks: TSection;
    works: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "Hamza's Hub",
    fullName: "Hamza Shahzad",
    email: "hamzashahzad@example.com",
  },
  hero: {
    name: "Hamza Shahzad",
    p: [
      "MERN Stack Developer",
      "A passionate Full Stack Developer who builds fast, reliable web apps with scalable backends and smooth, user-friendly experiences.",
    ],
  },
  contact: {
    p: "Get in Touch",
    h2: "Have a question or want to work together?",
    form: {
      name: {
        span: "Name",
        placeholder: "Your Name",
      },
      email: { span: "Email", placeholder: "your.email@example.com" },
      message: {
        span: "Message",
        placeholder: "Tell me how I can help.",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "About.",
      content:
        "A passionate Full Stack Developer who loves turning ideas into fast, reliable web applications. I focus on strong backends, smooth user experiences, clean code, scalability, and real-world impact.",
    },
    experience: {
      p: "A timeline of my professional work and contributions.",
      h2: "Experience.",
    },
    feedbacks: {
      p: "My academic journey and qualifications.",
      h2: "Education.",
    },
    works: {
      p: "Some of my recent work — detailed, functional, and designed with love.",
      h2: "Projects.",
      content:
        "Following projects showcase my skills and experience through real-world examples of my work. Each project is briefly described with links to code repositories and live demos.",
    },
  },
};
