import Image from "next/image";
import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "Whirling",
    description:
      "A stem-separated music visualizer using audio feature extraction and segmentation to drive synchronized OpenGL visuals at near 60fps in Python.",
    imageUrl: "/logos/tiled_whirling.png",
    technologies: ["Python", "OpenGL", "NumPy", "Librosa", "Spleeter"],
    githubUrl: "https://github.com/nate-h/Whirling",
    liveUrl: "https://vimeo.com/454955980",
    liveLabel: "Video Demo",
    bgColor: "bg-black",
    fullDescription: (
      <>
        <div className="mb-6 aspect-video w-full overflow-hidden rounded-lg bg-black">
          <iframe
            title="Whirling music visualizer demo on Vimeo"
            src="https://player.vimeo.com/video/454955980?h=6c41d8bc42&transparent=0"
            className="h-full w-full border-0"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            allowFullScreen
          />
        </div>
        <p>
          A music visualizer that uses audio feature extraction and source separation to create more
          representative visuals. Built from scratch and optimized to run near 60fps in Python.
        </p>

        <h4>TLDR: Color mapping by separated audio stem</h4>
        <p>The colors map to separated instrument sources:</p>
        <ul>
          <li className="text-emerald-300 font-medium">Green: vocals</li>
          <li className="text-sky-300 font-medium">Blue: other (piano, guitar, etc.)</li>
          <li className="text-rose-300 font-medium">Red: drums</li>
          <li className="text-purple-300 font-medium">Purple: bass</li>
        </ul>

        <h4>What is Whirling?</h4>
        <p>
          Whirling analyzes each track in a two-step preprocessing pipeline that runs source
          separation followed by feature extraction on each stem. Spleeter separates drums, vocals,
          bass, and other instruments, while Librosa separates percussion and harmonics and extracts
          audio features.
        </p>
        <p>
          Because I had not worked extensively with Python for real-time graphics, I built the
          renderer with Pygame and OpenGL, using NumPy for large array manipulation and OpenGL VAOs
          for rendering. There are 6 visualizers you can cycle through. Visualizers 1, 4, and 6 rely
          on moving averages, thresholds, and heuristics to dial in the response, using the color
          key above to represent each separated stem.
        </p>

        <h4>Brief description of each visualizer</h4>
        <ol>
          <li>
            <strong>combo_board:</strong> Uses both spectrograms and features to render a grid of
            squares. Each illuminated square represents a frequency range heard, with higher
            frequencies toward the top right and color mapped to the audio stem.
          </li>
          <li>
            <strong>debug:</strong> Shows all features generated for the current source separation
            plan.
          </li>
          <li>
            <strong>spectrogram:</strong> Shows all spectrograms generated for the current source
            separation plan.
          </li>
          <li>
            <strong>concentric_squares:</strong> Uses source-separated spectrograms to render
            concentric square rings representing active frequencies, blending colors when multiple
            stems occupy the same range.
          </li>
          <li>
            <strong>stacked_equalizers:</strong> Shows all frequencies heard with no adjustments.
          </li>
          <li>
            <strong>checkerboard:</strong> Same as combo_board, without feature extraction and with
            minimal filtering.
          </li>
        </ol>
      </>
    ),
  },
  {
    id: "3",
    title: "Image Effects",
    description:
      "A Jupyter notebook containing a couple dozen image transformations built with OpenCV and NumPy, from classic filter recreations to computer vision experiments.",
    imageUrl: "/logos/image-effects.png",
    technologies: ["Python", "OpenCV", "Jupyter Notebook", "NumPy"],
    githubUrl: "https://github.com/nate-h/image-effects",
    liveUrl: "https://github.com/nate-h/image-effects/blob/main/run.ipynb",
    liveLabel: "Notebook",
    bgColor: "bg-slate-900",
    fullDescription: (
      <>
        <Image
          alt="Image Effects OpenCV transformation examples"
          src="/logos/image-effects-2.png"
          width={1626}
          height={1244}
          sizes="(max-width: 896px) 100vw, 832px"
          className="mb-6 h-auto w-full rounded-lg"
        />
        <p>
          A{" "}
          <a
            href="https://github.com/nate-h/image-effects/blob/main/run.ipynb"
            target="_blank"
            rel="noopener noreferrer"
          >
            Jupyter notebook
          </a>{" "}
          containing a couple dozen image transformations built primarily with OpenCV and NumPy.
        </p>
        <p>
          I enjoy working on visual problems, whether it&apos;s game development, frontend tooling,
          or computer vision. One of my earliest side projects was{" "}
          <a
            href="https://www.mathworks.com/matlabcentral/fileexchange/35975-picture-letter-recognition-software"
            target="_blank"
            rel="noopener noreferrer"
          >
            letter recognition software written in MATLAB
          </a>
          . Even after working on computer vision professionally, I wanted a dedicated sandbox to
          explore OpenCV&apos;s primitives methodically across a wide set of small transformations.
        </p>
      </>
    ),
  },
  {
    id: "2",
    title: "Drone Command & Control",
    description:
      "A simulated drone command and control platform featuring real-time fleet management, mission planning, and live WebSocket telemetry visualization.",
    imageUrl: "/logos/drone-c2.jpg",
    technologies: ["React", "TypeScript", "Go", "WebSockets"],
    githubUrl: "https://github.com/nate-h/drone-c2",
    bgColor: "bg-slate-900",
    fullDescription: (
      <>
        <p>
          A simulated drone command-and-control (C2) sandbox built to explore real-time
          multi-vehicle telemetry, mission planning, and operator UI workflows.
        </p>
        <h4>Key Highlights</h4>
        <ul>
          <li>
            <strong>Real-time telemetry streaming:</strong> Go backend pushing live vehicle state
            updates over WebSockets to a React + TypeScript operator interface.
          </li>
          <li>
            <strong>Interactive mission planning:</strong> Waypoint assignment, status tracking, and
            live command dispatch across simulated drones.
          </li>
          <li>
            <strong>Operator-focused layout:</strong> Designed around fast situational awareness and
            clean visual separation of fleet health and controls.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "4",
    title: "Pacman Remake",
    description:
      "Browser remake of classic Pacman with dirty-rect rendering optimizations and Dijkstra's shortest-path algorithm driving ghost AI.",
    imageUrl: "/logos/pacman.png",
    technologies: ["JavaScript", "HTML5 Canvas"],
    githubUrl: "https://github.com/nate-h/pacman_js",
    liveUrl: "https://nate-h.github.io/pacman_js/",
    bgColor: "bg-black",
    fullDescription: (
      <>
        <div className="mb-6 flex justify-center overflow-x-auto">
          <iframe
            title="Playable Pacman Remake demo"
            src="https://nate-h.github.io/pacman_js/"
            allow="autoplay; encrypted-media"
            allowFullScreen
            className="h-[430px] w-full max-w-[600px] rounded-lg border-0 bg-black"
          />
        </div>
        <p>
          A lot of the fun in creating this game came from optimizing it. Rather than re-rendering
          the entire level each frame, I only re-rendered where changes happened and chose data
          structures and algorithms to avoid unnecessary work.
        </p>
        <p>
          The hardest part was building the ghost AI. I transformed the two-dimensional tile map
          into a navigation graph so ghosts could pathfind using Dijkstra&apos;s algorithm toward
          Pacman or roam randomly between nodes.
        </p>
      </>
    ),
  },
  {
    id: "5",
    title: "Fun with React",
    description:
      "A collection of small React and TypeScript examples built to explore React mental models and compare them with Vue.",
    imageUrl: "/logos/react-logo.png",
    technologies: ["React", "TypeScript", "Sass", "clsx"],
    githubUrl: "https://github.com/nate-h/fun-with-react",
    liveUrl: "https://nate-h.github.io/fun-with-react/",
    bgColor: "bg-slate-900",
    fullDescription: (
      <>
        <div className="mb-6 flex justify-center">
          <Image
            src="/logos/react-logo.png"
            alt="React Logo"
            width={200}
            height={200}
            className="h-auto w-40 object-contain"
          />
        </div>
        <p>
          <a
            href="https://github.com/nate-h/fun-with-react"
            target="_blank"
            rel="noopener noreferrer"
          >
            fun-with-react
          </a>{" "}
          is a collection of small React examples. Live demo{" "}
          <a
            href="https://nate-h.github.io/fun-with-react/"
            target="_blank"
            rel="noopener noreferrer"
          >
            here
          </a>
          .
        </p>
        <h4>Some quick thoughts on React coming from Vue</h4>
        <p>
          React wasn&apos;t the first web framework I learned, so translating mental models from Vue
          and Angular was an interesting exercise. There are many ways to structure a React app, and
          you lean heavily on plain JavaScript alongside a larger set of small ecosystem packages
          like <code>clsx</code>.
        </p>
        <p>
          One useful realization was how Vue&apos;s <code>computed</code> maps to React: in React, a
          plain derived <code>const</code> inside a component recomputes automatically on render,
          whereas in Vue you opt into reactivity explicitly.
        </p>
        <p>
          The standout strength of React is its massive ecosystem and documentation consistency,
          while Vue&apos;s Single File Components still shine for keeping markup, logic, and scoped
          styles cleanly co-located.
        </p>
      </>
    ),
  },
  {
    id: "6",
    title: "Super Mario Bros Reloaded",
    description:
      "Early C++ and SDL recreation of core Super Mario Bros mechanics built before my first engineering role, exploring OOP, threading, and data structures.",
    imageUrl: "/logos/mario.jpg",
    technologies: ["C++", "SDL"],
    liveUrl: "https://www.youtube.com/watch?v=EMslyjWIPGo",
    liveLabel: "Video Demo",
    bgColor: "bg-black",
    fullDescription: (
      <>
        <div className="mb-6 aspect-video w-full overflow-hidden rounded-lg bg-black">
          <iframe
            title="Super Mario Bros Reloaded demo video on YouTube"
            src="https://www.youtube.com/embed/EMslyjWIPGo"
            className="h-full w-full border-0"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        </div>
        <p>
          Growing up on Mario games, recreating core Super Mario Bros mechanics in C++ and SDL was
          one of my earliest self-directed projects. Sourcing sprite assets was surprisingly tough,
          and building the engine from scratch was a great hands-on introduction to C++,
          polymorphism, memory management, data structures, and threading.
        </p>
      </>
    ),
  },
  {
    id: "7",
    title: "MyTunes: a music player",
    description:
      "A desktop music player in Java built for fast playlist management, regex library filtering, and serialized metadata caching.",
    imageUrl: "/logos/mytunes.png",
    technologies: ["Java", "JavaZOOM"],
    liveUrl: "https://www.youtube.com/watch?v=1c4erMvMnVQ",
    liveLabel: "Video Demo",
    bgColor: "bg-slate-900",
    fullDescription: (
      <>
        <div className="mb-6 aspect-video w-full overflow-hidden rounded-lg bg-black">
          <iframe
            title="MyTunes Java music player demo video on YouTube"
            src="https://www.youtube.com/embed/1c4erMvMnVQ"
            className="h-full w-full border-0"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        </div>
        <p>
          Before streaming took over, I built MyTunes to make organizing a large local music library
          faster than iTunes. Building it taught me multithreaded synchronization, object
          serialization, regex filtering, and Swing UI development.
        </p>
        <p>
          I created this media player for the sole purpose of faster playlist management, adding
          hotkeys for inserting tracks and indicators showing playlist membership. Track metadata
          was indexed once into a hash map and serialized to disk so startup and lookups stayed
          fast, while audio playback ran on dedicated threads alongside live regex search.
        </p>
      </>
    ),
  },
  {
    id: "8",
    title: "My thoughts on learning Vue",
    description:
      "Notes from rewriting my previous personal website (v3) in Vue and Sass after years of working with AngularJS.",
    imageUrl: "/logos/vue-logo.png",
    technologies: ["Vue 3", "Sass", "TypeScript"],
    githubUrl: "https://github.com/nate-h/nhapeman.com_v3",
    bgColor: "bg-slate-900",
    fullDescription: (
      <>
        <div className="mb-6 flex justify-center">
          <Image
            src="/logos/vue-logo.png"
            alt="Vue Logo"
            width={200}
            height={200}
            className="h-auto w-40 object-contain"
          />
        </div>
        <p>
          I wrote my previous personal website (version 3) using Vue and Sass as a learning
          experience coming from an AngularJS background.{" "}
          <a
            href="https://github.com/nate-h/nhapeman.com_v3"
            target="_blank"
            rel="noopener noreferrer"
          >
            Check out the code here.
          </a>{" "}
          Building it from scratch gave me room to practice clean abstractions and the{" "}
          <a
            href="https://en.wikipedia.org/wiki/Don%27t_repeat_yourself"
            target="_blank"
            rel="noopener noreferrer"
          >
            DRY principle
          </a>{" "}
          without production deadline pressure.
        </p>
        <p>
          Compared to AngularJS, Vue&apos;s documentation was clear and approachable. AngularJS docs
          often defined concepts in terms of other framework-specific jargon, so you almost needed
          to understand everything at once just to understand one piece.
        </p>
        <p>
          Vue struck a great balance between flexibility and structure: formal places for props,
          watchers, methods, and lifecycle hooks kept components readable, and{" "}
          <a
            href="https://vuejs.org/guide/scaling-up/sfc.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Single File Components
          </a>{" "}
          made it painless to break interfaces into small, focused pieces without juggling three
          separate files per component.
        </p>
      </>
    ),
  },
  {
    id: "9",
    title: "Minesweeper Remake",
    description:
      "One of my earliest JavaScript game remakes, complete with classic flood-fill board reveal and retro sound effects.",
    imageUrl: "/logos/minesweeper.png",
    technologies: ["JavaScript"],
    liveUrl: "https://nate-h.github.io/minesweeper_js/",
    bgColor: "bg-slate-900",
    fullDescription: (
      <>
        <div className="mb-6 flex justify-center overflow-x-auto">
          <iframe
            title="Playable Minesweeper Remake demo"
            src="https://nate-h.github.io/minesweeper_js/"
            allow="autoplay; encrypted-media"
            allowFullScreen
            className="h-[370px] w-full max-w-[400px] rounded-lg border-0 bg-slate-900"
          />
        </div>
        <p>
          Minesweeper was one of the first games I remade as a programmer. It was a fun, scoped
          exercise in grid state management, recursive flood-fill clearing, and browser audio.
        </p>
      </>
    ),
  },
];
