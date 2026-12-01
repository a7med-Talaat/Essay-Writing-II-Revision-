const EXAM_MODELS = [
  {
    id: "exam-1",
    shortTitle: "Exam Model 1",
    essayType: "Cause & Effect (Block)",
    focus: "Lectures 1–5 Focus: Paragraph Sandwich, Thesis Pitfalls, Block Cause/Effect & Cause Signals",
    title: "Exam Model 1 — Foundations + Cause & Effect (Block Organization)",
    coverage: ["Paragraph Sandwich", "Thesis Pitfalls", "Cause/Effect Block", "Due to vs. Because"],
    choose: [
      {
        q: "In the 'sandwich' model of a paragraph, which sentence acts as the 'top bun' and MUST always be indented?",
        options: ["The supporting sentence", "The topic sentence", "The concluding sentence", "The thesis statement"],
        answer: 1,
        why: "Lecture 1&2 (Slides 7–8): The topic sentence is the opening sentence ('top bun'), states the main idea, and always needs to be indented."
      },
      {
        q: "Which of the following is NOT one of the four ways a 'final call' concluding sentence can end a paragraph?",
        options: ["Offer a suggestion", "Introduce a brand-new subtopic", "Make a prediction", "Carry a warning"],
        answer: 1,
        why: "Lecture 1&2 (Slide 10): A concluding sentence either restates the topic sentence or gives a final call (suggestion, opinion, prediction, or warning)—never a brand-new subtopic."
      },
      {
        q: "Which thesis statement suffers from the 'Statement of Purpose (Announcement)' problem?",
        options: [
          "Air pollution in Egypt has affected the country socially, politically, and economically.",
          "The aim of this essay is to compare architectural and structural systems.",
          "Walking is a good exercise for the muscles.",
          "Travelling abroad is very beneficial."
        ],
        answer: 1,
        why: "Lecture 1&2 (Slide 21): 'The aim of this essay is to...' announces the scope/direction without stating the writer's conclusion or argument."
      },
      {
        q: "In a Cause/Effect essay using Block Organization, what connects the Causes Block to the Effects Block?",
        options: [
          "A Venn diagram",
          "A hook sentence",
          "A transition sentence or transition paragraph",
          "A semicolon and comma"
        ],
        answer: 2,
        why: "Lecture 4 (Slide 6): Block Organization places a transition sentence or short transition paragraph between the causes block and the effects block."
      },
      {
        q: "______ the heavy traffic on the ring road, the university bus arrived thirty minutes late.",
        options: ["Because", "Since", "Due to", "Therefore"],
        answer: 2,
        why: "Lecture 5 (Slides 14 & 18): 'the heavy traffic on the ring road' is a noun phrase (no verb), so it requires a prepositional connector like Due to."
      },
      {
        q: "______ her consistent daily practice, Nadia won first place in the public speaking contest.",
        options: ["Thanks to", "Because", "Since", "Consequently"],
        answer: 0,
        why: "Lecture 5 (Slide 14): 'Thanks to' is followed by a noun phrase and is specifically appropriate for positive, favorable results."
      },
      {
        q: "Which sentence uses the coordinator 'for' with CORRECT punctuation?",
        options: [
          "We stayed indoors for it was raining heavily.",
          "We stayed indoors, for it was raining heavily.",
          "We stayed indoors; for, it was raining heavily.",
          "For it was raining heavily, we stayed indoors."
        ],
        answer: 1,
        why: "Lecture 5 (Slide 19): When 'for' means 'because' as a coordinator, you MUST place a comma in front of 'for'."
      },
      {
        q: "The laboratory lacked updated safety equipment; ______, all experiments were postponed until next month.",
        options: ["because of", "owing to", "consequently", "since"],
        answer: 2,
        why: "Lecture 5 (Slides 15–16): Between a semicolon (;) and a comma (,), use a result transition adverb such as 'consequently' followed by a clause."
      },
      {
        q: "How long should a balanced body paragraph typically be in a standard academic essay?",
        options: ["1 to 2 sentences", "About 3 to 5 sentences", "At least 15 sentences", "Exactly 10 sentences"],
        answer: 1,
        why: "Lecture 1&2 (Slide 15): Body paragraphs should be balanced—about three to five sentences each."
      },
      {
        q: "Which statement is an OPINION rather than a FACT?",
        options: [
          "Mount St. Helens is a volcano.",
          "In 2003, 60 percent of identity theft victims did not notify the police.",
          "Punishment for identity thieves is not severe enough.",
          "California is a state in the United States."
        ],
        answer: 2,
        why: "Lecture 3 (Slides 15 & 18): 'not severe enough' is a subjective value judgment that people can disagree about."
      }
    ],
    rewrite: [
      {
        tag: "Cause Connector",
        prompt: "Due to the rapid rise in fuel prices, many commuters have switched to public buses. <strong>(Rewrite using: Because)</strong>",
        answer: "<strong>Because fuel prices have risen rapidly,</strong> many commuters have switched to public buses.",
        note: "Rule: <code>Due to</code> takes a noun phrase, whereas <code>Because</code> requires a full clause (Subject + Verb)."
      },
      {
        tag: "Effect Connector",
        prompt: "Many students spend hours scrolling on their phones late at night. They feel exhausted during morning lectures. <strong>(Combine using: Consequently)</strong>",
        answer: "Many students spend hours scrolling on their phones late at night<strong>; consequently,</strong> they feel exhausted during morning lectures.",
        note: "Rule: Conjunctive adverb <code>consequently</code> takes a semicolon (or period) before it and a comma after it."
      },
      {
        tag: "Fix Weak Thesis",
        prompt: "This essay describes the causes and effects of smartphone addiction among teenagers. <strong>(Rewrite as a strong Thesis Statement)</strong>",
        answer: "Smartphone addiction among teenagers stems from endless algorithmic feeds and social peer pressure, leading to chronic sleep loss and declining academic focus.",
        note: "Rule (Lecture 1&2, Slide 21): Remove the 'Statement of Purpose' announcement ('This essay describes...') and state the actual causes and effects."
      },
      {
        tag: "Punctuation & Cause",
        prompt: "The outdoor festival was cancelled, because the storm damaged the main stage. <strong>(Correct the punctuation error)</strong>",
        answer: "The outdoor festival was cancelled <strong>because</strong> the storm damaged the main stage.",
        note: "Rule (Lecture 5, Slide 19): You MUST NOT put a comma in front of <code>because</code> when it sits in the middle of a sentence."
      },
      {
        tag: "Proofread Sentence",
        prompt: "Thanks to the severe drought, thousands of farmers lost their crops last year. <strong>(Correct the connector choice)</strong>",
        answer: "<strong>Due to / Because of</strong> the severe drought, thousands of farmers lost their crops last year.",
        note: "Rule (Lecture 5, Slides 3 & 14): <code>Thanks to</code> implies gratitude for a positive outcome; for negative outcomes, use <code>Due to</code> or <code>Because of</code>."
      },
      {
        tag: "Restate Concluding Sentence",
        prompt: "<em>Topic Sentence:</em> Regular reading strengthens students' vocabulary, focus, and writing fluency. <strong>(Write a Concluding Sentence by restating it in different words)</strong>",
        answer: "For these reasons, developing a daily reading habit is one of the smartest ways for learners to enrich their language skills and concentration.",
        note: "Rule (Lecture 1&2, Slide 10): Restatement keeps the same core idea using fresh vocabulary and structure."
      }
    ],
    essay: {
      prompt: "Write a well-organized <strong>Cause and Effect essay</strong> (using <strong>Block Organization</strong>) on: <em>\"The Causes and Effects of Smartphone Addiction Among University Students.\"</em>",
      plan: "<strong>Intro:</strong> Hook + Background + Thesis (naming 2 causes: social validation & entertainment apps; 2 effects: poor academic performance & sleep deprivation) &rarr; <strong>Body 1 (Cause 1):</strong> Fear of missing out &amp; social validation &rarr; <strong>Body 2 (Cause 2):</strong> Endless short-video &amp; gaming algorithms &rarr; <strong>Transition + Body 3 (Effect 1):</strong> Declining academic concentration &rarr; <strong>Body 4 (Effect 2):</strong> Chronic sleep loss &amp; fatigue &rarr; <strong>Conclusion.</strong>",
      title: "Causes and Effects of Smartphone Addiction Among University Students",
      paragraphs: [
        "Walk into any university cafeteria today, and you will see dozens of students sitting together in complete silence, eyes fixed on glowing screens. Over the past decade, smartphones have evolved from simple communication tools into indispensable digital companions. While these devices provide instant access to academic resources, many undergraduates struggle to control their daily screen time. Smartphone addiction among university students is driven by psychological peer pressure and addictive app design, resulting in weakened academic performance and chronic sleep deprivation.",
        "One major cause of excessive smartphone use is the constant desire for social connection and validation. Many students fear missing out on group chats, campus updates, or trending social media posts. Because notifications arrive every few minutes, undergraduates feel compelled to check their screens repeatedly so they remain included in their social circles. Over time, this habit turns into an automatic reflex rather than a conscious choice.",
        "Another key cause is the deliberate design of modern entertainment applications. Social platforms and mobile games use personalized algorithms, infinite scrolling, and short video clips to hold users' attention for hours. Since each new clip triggers a quick burst of interest, students who intend to take a five-minute study break often end up browsing for an entire evening.",
        "While these psychological and technological triggers explain why smartphone dependency grows so easily, the resulting consequences on students' academic and physical lives are deeply concerning. First, constant screen checking severely damages academic performance. Students who glance at messages during lectures or while writing assignments break their concentration repeatedly. As a result, they retain less information, take longer to finish tasks, and often earn lower exam grades.",
        "In addition, smartphone overuse directly causes chronic sleep deprivation. Late-night browsing exposes the eyes to bright blue light, which interferes with natural sleep hormones and delays bedtime. Consequently, tired students wake up exhausted, skip early classes, and lack the mental energy required for effective learning throughout the day.",
        "In conclusion, smartphone addiction among university students stems from both social anxiety and engineered app features, and it leads to lower grades and poor sleep. Unless students set deliberate daily screen limits and keep phones away from their desks and beds, their academic potential and well-being will continue to suffer."
      ]
    }
  },
  {
    id: "exam-2",
    shortTitle: "Exam Model 2",
    essayType: "Compare & Contrast (Block)",
    focus: "Lectures 1–3, 6, 8 Focus: Essay Coherence, Thesis Scope, Venn & Compare/Contrast Block",
    title: "Exam Model 2 — Essay Coherence + Compare & Contrast (Block Pattern)",
    coverage: ["Three Keys to Coherence", "WWII Thesis Scope", "Venn Brainstorm", "Compare/Contrast Block"],
    choose: [
      {
        q: "Which of the following is NOT one of the 'Three Keys' to making a logical division essay coherent?",
        options: [
          "Divide your topic into subtopics and discuss each in a separate paragraph",
          "Write a thesis statement that indicates logical division",
          "Use transitions between paragraphs to guide the reader",
          "Use contractions like isn't and hasn't to sound conversational"
        ],
        answer: 3,
        why: "Lecture 3 (Slide 13) lists the 3 Keys (subtopics in separate paragraphs, logical-division thesis, transitions). Lecture 10 (Slide 4) reminds writers to avoid contractions."
      },
      {
        q: "Which transition phrase best echoes previous body paragraphs (like the 'Aggressive Drivers' model) when introducing Body Paragraph 3?",
        options: [
          "Social media is popular today.",
          "In addition to cutting off and tailgating other cars, aggressive drivers...",
          "The objective of this essay is to discuss aggressive drivers.",
          "Furthermore, cars have four wheels."
        ],
        answer: 1,
        why: "Lecture 3 (Slide 14): Referring back to the previous two body points ('In addition to cutting off and tailgating...') creates a strong coherence bridge."
      },
      {
        q: "Why was Option A rejected for the prompt 'Discuss the social, political and economic effects of WWII on the US'?",
        options: [
          "It used a comma before 'and'",
          "It mentioned only the economic effects and left out social and political effects",
          "It was written in the past tense",
          "It was a question instead of a statement"
        ],
        answer: 1,
        why: "Lecture 1&2 (Slide 24): Option A only covered the economy, whereas Option B covered economy, government (political), and the American people (social)."
      },
      {
        q: "What is the main purpose of a Compare/Contrast essay according to Lecture 6?",
        options: [
          "To list random trivial facts about two unrelated items",
          "To explore similarities and differences in order to reveal a deeper insight",
          "To prove that one subject is always 100% bad",
          "To summarize a single event chronologically"
        ],
        answer: 1,
        why: "Lecture 6 (Slide 8): Compare/Contrast writing examines similarities and differences between two or more subjects to reveal a deeper insight."
      },
      {
        q: "When brainstorming with a Venn Diagram, what belongs in the center overlapping section?",
        options: [
          "Only the differences of Topic 1",
          "Likenesses (similarities) with a big impact that you can demonstrate",
          "Your concluding warning",
          "Contextually specific details unique to Topic 2"
        ],
        answer: 1,
        why: "Lecture 6 (Slide 7): The overlapping center lists impactful, demonstrable similarities between the two topics."
      },
      {
        q: "In the Block Organizational Pattern for a Compare/Contrast essay, how are the body paragraphs arranged?",
        options: [
          "Each paragraph compares both subjects on a single point",
          "All similarities are grouped in one block and all differences in another block",
          "Only differences are discussed without transitions",
          "Every sentence alternates randomly between Topic A and Topic B"
        ],
        answer: 1,
        why: "Lecture 8 (Slides 12–13): Block Pattern groups all similarities into Block 1 and all differences into Block 2 (or vice versa), linked by a transition."
      },
      {
        q: "Which tip from Lecture 8 helps keep a Compare/Contrast essay fair and well-structured?",
        options: [
          "Write 90% about Subject A and 10% about Subject B",
          "Discuss both items equally",
          "Avoid using a Venn diagram",
          "Introduce new points in the conclusion"
        ],
        answer: 1,
        why: "Lecture 8 (Slide 14): Always discuss both items equally, choose an arguable topic, use a Venn diagram, connect ideas, and restate/summarize in the conclusion."
      },
      {
        q: "According to the 'Japan and the United States: Different but Alike' reading, what is a CORE SIMILARITY between the two nations?",
        options: [
          "Both have completely homogeneous single-ethnicity populations",
          "Both share consumer and fast-food culture as well as high work stress",
          "Both prioritize miniature-scale transistors over large airplanes",
          "Both reject formality in social behavior"
        ],
        answer: 1,
        why: "Lecture 8 (Slide 17): Their core similarities are mother-country cultural origins (China/Britain), consumer & fast-food culture, and high work dedication/stress."
      },
      {
        q: "Which of the following is the BEST thesis statement for a Compare/Contrast essay?",
        options: [
          "Online learning and classroom learning are both forms of education.",
          "This essay will compare online learning and classroom learning.",
          "Although online learning and traditional classroom learning both help students gain knowledge, they differ sharply in scheduling flexibility and face-to-face interaction.",
          "Online learning is good, and classrooms have desks."
        ],
        answer: 2,
        why: "Lectures 1&2, 8: It is specific, avoids 'This essay will...', and previews both similarities and key parallel differences."
      },
      {
        q: "Which statement is a Thesis Problem known as 'Too Limited'?",
        options: [
          "Technology is important in our lives.",
          "Walking is a good exercise for the muscles.",
          "The objective of this essay is to discuss budget plans.",
          "TV commercials are annoying, but they give a snack break."
        ],
        answer: 1,
        why: "Lecture 1&2 (Slide 20): 'Walking is a good exercise for the muscles' is a simple, dead-end fact/observation that cannot sustain a full essay."
      }
    ],
    rewrite: [
      {
        tag: "Improve Too-Broad Thesis",
        prompt: "Technology is important in education. <strong>(Rewrite into a strong, specific Thesis Statement)</strong>",
        answer: "Integrating digital technology into university classrooms strengthens education by enabling interactive lessons, providing instant research access, and supporting personalized feedback.",
        note: "Rule (Lecture 1&2, Slides 20 & 28): Replace vague adjectives like <em>important</em> with specific subtopics."
      },
      {
        tag: "Contrast Transition",
        prompt: "Online learning offers flexible schedules. Traditional classroom learning provides immediate face-to-face interaction. <strong>(Combine using: whereas)</strong>",
        answer: "Online learning offers flexible schedules<strong>, whereas</strong> traditional classroom learning provides immediate face-to-face interaction.",
        note: "Rule (Lecture 10, Slide 10): Always use a comma with the subordinator <code>whereas</code>."
      },
      {
        tag: "Similarity Transition",
        prompt: "Japan adopted foundational cultural traditions from China. The United States drew foundational traditions from Great Britain. <strong>(Combine using: similarly)</strong>",
        answer: "Japan adopted foundational cultural traditions from China<strong>; similarly,</strong> the United States drew foundational traditions from Great Britain.",
        note: "Rule (Lecture 10, Slide 10): Conjunctive adverbs like <code>similarly</code> take a semicolon before and a comma after."
      },
      {
        tag: "Fix Statement of Purpose",
        prompt: "The objective of this essay is to discuss how engineers influenced environmental problems. <strong>(Rewrite as a true Thesis Statement)</strong>",
        answer: "Modern engineers help solve urgent environmental problems through renewable energy systems, cleaner water-treatment designs, and sustainable urban infrastructure.",
        note: "Rule (Lecture 1&2, Slide 21): State the conclusion/claim directly instead of announcing the essay's objective."
      },
      {
        tag: "Block Transition Sentence",
        prompt: "Write a smooth <strong>transition sentence</strong> to connect a Similarities Block (about city life and country life) to a Differences Block.",
        answer: "Although living in a major city and living in the countryside share basic community needs, the two lifestyles differ dramatically in daily pace, career opportunities, and living costs.",
        note: "Rule (Lecture 8, Slides 13 & 15): Acknowledge the first block (similarities) while introducing the second block (differences)."
      },
      {
        tag: "Supporting Proof",
        prompt: "<em>Claim:</em> Identity theft is increasing rapidly. <strong>(Rewrite by adding specific factual proof—statistics or source—as taught in Lecture 3)</strong>",
        answer: "Identity theft is increasing rapidly; for example, cases reported to the Federal Trade Commission jumped from 31,000 in 2000 to 210,000 in 2003.",
        note: "Rule (Lecture 3, Slides 17–18): 'Facts need proof' via examples, statistics, or quotations."
      }
    ],
    essay: {
      prompt: "Write a well-organized <strong>Compare and Contrast essay</strong> using the <strong>Block Organizational Pattern</strong> on: <em>\"Online Learning vs. Traditional Classroom Learning.\"</em>",
      plan: "<strong>Intro:</strong> Hook + Background + Thesis &rarr; <strong>Body 1 (Block 1: Similarities):</strong> Shared academic goals, required assignments, guidance from qualified teachers &rarr; <strong>Transition + Body 2 (Block 2: Differences):</strong> Learning environment (internet vs. physical room), scheduling flexibility vs. fixed hours, and face-to-face social interaction &rarr; <strong>Conclusion:</strong> Restate thesis + summarize + final thought.",
      title: "Online Learning vs. Traditional Classroom Learning",
      paragraphs: [
        "Only a generation ago, earning a university degree almost always required sitting inside a physical lecture hall. Today, high-speed internet and digital platforms allow millions of students to attend classes from their bedrooms or local cafes. As higher education continues to evolve, learners often debate which format delivers the better experience. Although online learning and traditional classroom learning share core educational goals and academic expectations, they differ significantly in flexibility, physical environment, and personal interaction.",
        "First, both online and classroom courses share the same fundamental academic purpose and responsibilities. Regardless of format, both methods aim to help students gain deep knowledge in their chosen field. Furthermore, learners in both settings are required to complete regular assignments, prepare for quizzes, and meet strict submission deadlines. In addition, both approaches allow students to learn from experienced instructors who explain complex concepts, answer questions, and evaluate progress fairly.",
        "Although both learning methods share these essential academic foundations, they differ sharply in how students experience daily instruction. To begin with, online learning takes place entirely over the internet, giving students remarkable flexibility to study from home and manage part-time jobs or family duties. In contrast, classroom learning takes place in a physical room on a fixed schedule, which demands daily commuting. Moreover, whereas online courses can sometimes feel isolating behind a screen, traditional classrooms provide immediate face-to-face interaction with peers and professors, encouraging spontaneous discussion and teamwork.",
        "In conclusion, while online learning and classroom learning both guide students toward academic success through structured assignments and expert instruction, their differences in convenience and personal contact are unmistakable. Ultimately, choosing between the two formats depends on whether a student prioritizes flexible scheduling or lively in-person engagement."
      ]
    }
  },
  {
    id: "exam-3",
    shortTitle: "Exam Model 3",
    essayType: "Cause & Effect (Chain)",
    focus: "Lectures 3 & 5 Focus: Facts vs Opinions, Chain Organization & Effect Signal Words",
    title: "Exam Model 3 — Facts/Proof + Cause & Effect (Chain Organization)",
    coverage: ["Facts vs. Opinions", "Chain Reaction", "Result Signals", "Thereby & So"],
    choose: [
      {
        q: "According to Lecture 3, what are the THREE kinds of specific supporting details used to prove factual claims?",
        options: [
          "Hooks, titles, and contractions",
          "Examples, statistics, and quotations",
          "Opinions, guesses, and warnings",
          "Venn diagrams, nouns, and gerunds"
        ],
        answer: 1,
        why: "Lecture 3 (Slide 17): 'Facts need proof. Kinds of specific supporting details include examples, statistics, and quotations.'"
      },
      {
        q: "Which statement best defines 'Chain Organization' in a Cause/Effect essay?",
        options: [
          "Grouping all causes in Body 1 and all effects in Body 2",
          "A series of events in which Event 1 causes Event 2, which in turn causes Event 3",
          "Comparing Subject A and Subject B side-by-side on three factors",
          "Listing three unrelated opinions without transitions"
        ],
        answer: 1,
        why: "Lecture 5 (Slide 5): Chain Organization links causes and effects like a chain reaction where each effect becomes the cause of the next event."
      },
      {
        q: "In the chain 'I stayed up late -> I did not get enough sleep -> I felt tired -> I could not concentrate in class', what role does 'I did not get enough sleep' play?",
        options: [
          "It is only a hook",
          "It is Effect 1 AND Cause 2",
          "It is the final conclusion",
          "It is an unrelated opinion"
        ],
        answer: 1,
        why: "Lecture 5 (Slide 6): Middle links in a chain act as both the effect of the previous step and the cause of the next step."
      },
      {
        q: "Which sentence correctly uses 'as a result' vs. 'as a result of'?",
        options: [
          "As a result of they cannot focus well, they make mistakes.",
          "As a result, heavy rain, the match stopped.",
          "Workers needed meat; as a result, hunters killed bison by the thousands.",
          "The match stopped as a result the rain."
        ],
        answer: 2,
        why: "Lecture 5 (Slide 22 Note): 'as a result' is followed by a full independent clause (introduces an effect), while 'as a result of' is followed by a noun phrase (introduces a cause)."
      },
      {
        q: "The 85 surviving bison were protected in Yellowstone Park in 1892, ______ saving the species from total extinction.",
        options: ["thereby", "because", "due to", "whereas"],
        answer: 0,
        why: "Lecture 5 (Slide 22): 'thereby' is most frequently used directly in front of '-ing' phrases ('thereby saving...')."
      },
      {
        q: "Which verb correctly introduces an EFFECT rather than a cause?",
        options: ["resulted from", "was the result of", "resulted in", "stemmed from"],
        answer: 2,
        why: "Lecture 5 (Slides 19 & 22): 'result from' introduces a cause; 'result in' (like 'cause') introduces an effect."
      },
      {
        q: "Which sentence is grammatically CORRECT?",
        options: [
          "Because students are tired, so they lose motivation.",
          "Technology directly affects on students' rest.",
          "Checking notifications constantly creates mental alertness.",
          "Many teenagers suffers from sleep deprivation."
        ],
        answer: 2,
        why: "Lecture 5 (Slides 3 & 25): Gerund subject 'Checking' is singular so it takes 'creates'. Never use 'Because...so', 'affect on', or plural subject + '-s' verb."
      },
      {
        q: "Native Americans began trading bison skins for steel knives and guns, ______ they began killing bison in larger numbers.",
        options: ["so", "for", "due to", "despite"],
        answer: 0,
        why: "Lecture 5 (Slide 22): Coordinator 'so' follows a comma to introduce an effect clause."
      },
      {
        q: "What are the THREE purposes of a concluding paragraph according to Lecture 3?",
        options: [
          "Add a hook, indent the first line, and list new statistics",
          "Signal the end, remind the reader of main points, and leave final thoughts",
          "State a statement of purpose, define words, and give 5 examples",
          "Explain a Venn diagram, copy the intro word-for-word, and stop"
        ],
        answer: 1,
        why: "Lecture 3 (Slide 20): A conclusion (1) signals the end with a transition, (2) summarizes subtopics or paraphrases thesis, and (3) leaves final thoughts."
      },
      {
        q: "Which connector can be followed by EITHER a clause OR a noun phrase according to Lecture 5?",
        options: ["Because", "Hence", "Owing to", "For"],
        answer: 1,
        why: "Lecture 5 (Slide 15): The Connectors of Result chart explicitly notes 'Hence + clause or noun phrase'."
      }
    ],
    rewrite: [
      {
        tag: "Effect Signal",
        prompt: "War, famine, and ethnic violence have caused a flood of refugees in the past 50 years. <strong>(Rewrite using: As a result)</strong>",
        answer: "War, famine, and ethnic violence have plagued several regions in the past 50 years<strong>; as a result,</strong> there has been a flood of refugees.",
        note: "Rule (Lecture 5, Slides 21–22): <code>As a result</code> introduces an effect clause after a semicolon or period."
      },
      {
        tag: "Result Verb",
        prompt: "Overhunting and loss of habitat caused the near extinction of the bison. <strong>(Rewrite using: resulted in)</strong>",
        answer: "Overhunting and loss of habitat <strong>resulted in</strong> the near extinction of the bison.",
        note: "Rule (Lecture 5, Slide 22): <code>result in</code> replaces <code>cause</code> to link cause &rarr; effect."
      },
      {
        tag: "Participial Effect",
        prompt: "The government created a protected national park, and this saved the endangered species. <strong>(Combine using: thereby)</strong>",
        answer: "The government created a protected national park<strong>, thereby saving</strong> the endangered species.",
        note: "Rule (Lecture 5, Slide 22): <code>thereby</code> sits after a comma before an <code>-ing</code> verb phrase."
      },
      {
        tag: "Proofread Error",
        prompt: "As a result of they cannot focus well, students may forget important facts during exams. <strong>(Fix the connector error)</strong>",
        answer: "<strong>Because</strong> they cannot focus well, students may forget important facts during exams. <em>(Or: <strong>As a result of poor focus,</strong> students may...)</em>",
        note: "Rule (Lecture 5, Slide 25): <code>As a result of</code> cannot precede a full clause (<em>they cannot focus</em>)."
      },
      {
        tag: "Noun Phrase Conversion",
        prompt: "Hollywood movies are famous for special effects because U.S. audiences demand them. <strong>(Rewrite using: Due to)</strong>",
        answer: "Hollywood movies are famous for special effects <strong>due to</strong> U.S. audiences' demand for them.",
        note: "Rule (Lecture 5, Slide 21): Convert the clause <em>U.S. audiences demand them</em> into a noun phrase after <code>due to</code>."
      },
      {
        tag: "Concluding Paragraph",
        prompt: "<em>Thesis:</em> A person can control stress by setting realistic goals, taking up a hobby, and exercising regularly. <strong>(Write a 2-sentence Concluding Paragraph)</strong>",
        answer: "In conclusion, although busy daily life makes stress unavoidable, individuals can manage it by setting realistic goals, enjoying a personal hobby, and staying physically active. Adopting these three simple habits today will lead to a calmer and healthier future.",
        note: "Rule (Lecture 3, Slides 20–21): Signal end + summarize subtopics/paraphrase thesis + leave final thought."
      }
    ],
    essay: {
      prompt: "Write a well-developed <strong>Cause and Effect essay</strong> using <strong>Chain Organization</strong> on: <em>\"How Lack of Sleep Creates a Chain Reaction Affecting Students' Academic Performance.\"</em>",
      plan: "<strong>Intro:</strong> Hook + Background + Thesis (previewing the chain from late-night habits to academic decline) &rarr; <strong>Body 1 (Link 1):</strong> Late-night screen/study habits &rarr; melatonin suppression &amp; sleep deprivation &rarr; <strong>Body 2 (Link 2):</strong> Sleep deprivation &rarr; daytime fatigue, slow memory &amp; poor lecture focus &rarr; <strong>Body 3 (Link 3):</strong> Poor focus &rarr; missed notes, low exam grades &amp; anxiety &rarr; <strong>Conclusion.</strong>",
      title: "How Lack of Sleep Triggers a Chain Reaction in Academic Performance",
      paragraphs: [
        "Many university students treat sleep as an optional luxury that can be traded for extra hours of entertainment or last-minute cramming. Yet medical research consistently demonstrates that rest is the foundation of memory, mood, and cognitive speed. When undergraduates repeatedly sacrifice sleep, the damage rarely stops at feeling sleepy the next morning. Instead, chronic lack of sleep sets off a destructive chain reaction in which late-night screen exposure causes sleep deprivation, leading to daytime exhaustion, poor classroom focus, and ultimately declining grades and heightened stress.",
        "The first link in this chain begins when students stay awake late at night using laptops and smartphones. Due to the bright blue light emitted by digital screens, the brain struggles to produce melatonin, the hormone necessary for deep sleep. Consequently, students lie awake for hours or wake up repeatedly to check incoming notifications, resulting in severe sleep deprivation.",
        "This lack of restorative sleep immediately triggers the second link in the chain: overwhelming daytime fatigue and mental sluggishness. Because the brain has not had enough time to rest and organize the previous day's information, tired students struggle to stay alert during morning lectures. As a result, their attention wanders, they miss key explanations from professors, and they fail to absorb complex course material.",
        "In the final link of the chain, weakened concentration directly leads to poor academic results and emotional burnout. Since students cannot recall key concepts clearly, they make avoidable mistakes on quizzes and submit rushed assignments, thereby lowering their overall grades. Because of these disappointing results, many learners feel anxious and lose academic confidence, which ironically keeps them awake even later worrying about future exams.",
        "In conclusion, insufficient sleep is never an isolated problem; rather, it sets off a predictable domino effect from late-night habits to exhaustion, lost focus, and falling grades. Therefore, university students should protect a consistent seven-to-eight-hour sleep schedule so they can break this cycle and perform at their best."
      ]
    }
  },
  {
    id: "exam-4",
    shortTitle: "Exam Model 4",
    essayType: "Compare & Contrast (Point-by-Point)",
    focus: "Lectures 8–9 Focus: Point-by-Point Pattern, Thesis & Outline Identification, Alligator vs Crocodile",
    title: "Exam Model 4 — Point-by-Point Organization & Outline Mastery",
    coverage: ["Point-by-Point Pattern", "Exercise 1 & 2 Outlines", "Contrast Signals", "Parallel Criteria"],
    choose: [
      {
        q: "In a Point-by-Point Compare/Contrast essay, what is the topic of each separate body paragraph?",
        options: [
          "Subject A alone in Body 1, Subject B alone in Body 2",
          "One single point of comparison (factor), analyzing both Subject A and Subject B side-by-side",
          "All similarities in Body 1 and all differences in Body 2",
          "Random historical anecdotes"
        ],
        answer: 1,
        why: "Lecture 9 (Slides 6–8): Each body paragraph focuses on one factor (e.g., Salary, Benefits, Atmosphere) and compares both subjects directly."
      },
      {
        q: "Which essay outline follows the Point-by-Point Organizational Pattern?",
        options: [
          "Body 1: Similarities between athletes and soldiers; Body 2: Differences between athletes and soldiers.",
          "Body 1: Financial Stability (full-time vs. freelancing); Body 2: Work Schedule (full-time vs. freelancing); Body 3: Career Autonomy (full-time vs. freelancing).",
          "Body 1: Cause 1 & Cause 2; Body 2: Effect 1 & Effect 2.",
          "Body 1: Everything about Japan; Body 2: Nothing about the U.S."
        ],
        answer: 1,
        why: "Lecture 9 (Slide 11, Exercise 2): Outline B organizes each body paragraph by a single criterion comparing both careers side-by-side."
      },
      {
        q: "______ her brother, who loves jogging outdoors every morning, Sarah prefers to stay inside and read.",
        options: ["Both", "However", "Unlike", "Similarly"],
        answer: 2,
        why: "Lecture 9 (Slide 3): 'Unlike' is a contrast preposition followed by a noun phrase ('her brother...')."
      },
      {
        q: "Summer days are long and warm, ______ winter days are short and cold.",
        options: ["where", "whereas", "whileas", "despite"],
        answer: 1,
        why: "Lecture 9 (Slide 3): 'whereas' (after a comma) contrasts two opposite clauses. 'whileas' is not an English word."
      },
      {
        q: "Identify the sentence that has a PUNCTUATION ERROR taught in Lecture 9 (Slide 4):",
        options: [
          "The math exam was surprisingly easy although the history test was very difficult.",
          "The math exam was surprisingly easy; however, the history test was very difficult.",
          "The math exam was surprisingly easy; although, the history test was very difficult.",
          "The math exam was surprisingly easy; in contrast, the history test was very difficult."
        ],
        answer: 2,
        why: "Lecture 9 (Slide 4): Never put a semicolon before and comma after 'although' ('; although,') because 'although' is a subordinator, not a conjunctive adverb."
      },
      {
        q: "Which thesis statement most clearly predicts a 3-body-paragraph Point-by-Point essay?",
        options: [
          "Large cities and small towns share similarities yet differ in many ways.",
          "To choose between a public university and a private college, a student must evaluate tuition costs, campus culture, and degree specialization.",
          "Public universities are interesting.",
          "This essay will talk about universities and colleges."
        ],
        answer: 1,
        why: "Lecture 9 (Slide 9): It names 3 exact factors (tuition costs, campus culture, degree specialization) that become Body 1, Body 2, and Body 3."
      },
      {
        q: "What is the role of the Conclusion in a Point-by-Point essay (Lecture 9, Slide 7)?",
        options: [
          "Introduce a fourth unrelated factor",
          "Synthesize the findings across all points of comparison to present a final evaluation",
          "Copy the first body paragraph again",
          "List only the definitions of key terms"
        ],
        answer: 1,
        why: "Lecture 9 (Slides 7–8): The conclusion restates the thesis, summarizes main points, and synthesizes findings across all factors."
      },
      {
        q: "______ the heavy rain, the hikers continued climbing up the mountain trail.",
        options: ["However", "Although", "Despite", "Inspite"],
        answer: 2,
        why: "Lecture 9 (Slide 3): 'Despite' takes the noun phrase 'the heavy rain'. ('Inspite' is misspelled and lacks 'of'.)"
      },
      {
        q: "Which of these is a valid Comparison (similarity) signal word pair?",
        options: ["neither...nor", "whereas...however", "although...but", "despite...yet"],
        answer: 0,
        why: "Lecture 10 (Slide 8): 'both...and', 'not only...but also', and 'neither...nor' are Comparison coordinators."
      },
      {
        q: "In Lecture 3, why does a factual statement like 'Cigarettes are addictive' still need supporting details?",
        options: [
          "Because it is an opinion",
          "Because readers may not agree without proof such as examples, statistics, or quotations",
          "Because facts should never appear in essays",
          "Because facts must always be placed in the hook"
        ],
        answer: 1,
        why: "Lecture 3 (Slide 17): 'Facts need proof'—readers expect specific supporting details (examples, statistics, quotations) to verify true statements."
      }
    ],
    rewrite: [
      {
        tag: "Fix ; although Error",
        prompt: "The first chapter of the novel was slow; although, the second chapter quickly became exciting. <strong>(Fix the error in two different ways)</strong>",
        answer: "<strong>Way 1:</strong> The first chapter of the novel was slow<strong>; however,</strong> the second chapter quickly became exciting.<br /><strong>Way 2:</strong> <strong>Although</strong> the first chapter of the novel was slow<strong>,</strong> the second chapter quickly became exciting.",
        note: "Rule (Lecture 9, Slide 4): Replace <code>; although,</code> with <code>; however,</code> OR move <code>Although</code> to the start as a subordinator."
      },
      {
        tag: "Convert Block to Point-by-Point",
        prompt: "<em>Block Thesis:</em> Living in a city and living in a town share similarities, yet differ in lifestyle. <strong>(Rewrite as a 3-factor Point-by-Point Thesis)</strong>",
        answer: "To decide between living in a large city or a small town, residents should compare both environments on <strong>housing affordability, career opportunities, and daily lifestyle pace</strong>.",
        note: "Rule (Lecture 9, Slides 6 & 9): Name the exact 3 comparison factors that will structure Body 1, Body 2, and Body 3."
      },
      {
        tag: "Subordinator Punctuation",
        prompt: "Public transport saves money while driving offers personal departure freedom. <strong>(Add missing punctuation)</strong>",
        answer: "Public transport saves money<strong>,</strong> while driving offers personal departure freedom.",
        note: "Rule (Lecture 10, Slides 9–10): Always use a comma with subordinators <code>while</code> and <code>whereas</code>."
      },
      {
        tag: "Noun Phrase Contrast",
        prompt: "Even though freelancing offers flexible hours, many workers prefer full-time jobs. <strong>(Rewrite using: Despite)</strong>",
        answer: "<strong>Despite the flexible hours of freelancing</strong> (or <em>Despite freelancing offering flexible hours</em>), many workers prefer full-time jobs.",
        note: "Rule (Lecture 10, Slide 10): <code>Despite</code> must be followed by a noun phrase or gerund, not a finite clause."
      },
      {
        tag: "Cause/Effect Rewrite",
        prompt: "Since European audiences prefer psychological issues, European movies are quieter. <strong>(Rewrite using: Consequently)</strong>",
        answer: "European audiences seem to prefer psychological issues<strong>; consequently,</strong> European movies are generally quieter.",
        note: "Rule (Lecture 5, Slide 21): Move from a cause subordinator (<code>Since</code>) to a result transition (<code>; consequently,</code>)."
      },
      {
        tag: "Eliminate Double Contrast",
        prompt: "Although international students face severe culture shock, but their communication skills improve over time. <strong>(Correct the sentence)</strong>",
        answer: "<strong>Although</strong> international students face severe culture shock<strong>,</strong> their communication skills improve over time.",
        note: "Rule (Lecture 10, Slide 10): NEVER use two contrast signals (<code>Although</code> + <code>but</code>) in the same sentence."
      }
    ],
    essay: {
      prompt: "Write a 5-paragraph <strong>Compare and Contrast essay</strong> using the <strong>Point-by-Point Organizational Pattern</strong> on: <em>\"Freelancing vs. Full-Time Employment.\"</em>",
      plan: "<strong>Intro:</strong> Hook + Background + Thesis naming 3 factors (Financial Stability, Work Schedule, Career Autonomy) &rarr; <strong>Body 1:</strong> Financial Stability (full-time regular paycheck/benefits vs. freelance variable income) &rarr; <strong>Body 2:</strong> Work Schedule (set office hours vs. flexible remote hours) &rarr; <strong>Body 3:</strong> Career Autonomy (supervisor-driven vs. self-directed) &rarr; <strong>Conclusion:</strong> Synthesize all 3 factors.",
      title: "Freelancing vs. Full-Time Employment: Choosing the Right Career Path",
      paragraphs: [
        "Graduating from university brings an exciting yet challenging question: should new professionals pursue a traditional corporate job or build an independent career online? With the rapid growth of remote digital platforms, freelancing has become a serious alternative to conventional office work. Although both freelancing and full-time employment require strong professional skills and strict deadline discipline, they differ dramatically in financial stability, work schedule, and career autonomy.",
        "The first major point of comparison between full-time employment and freelancing is financial stability. Full-time employees receive a predictable monthly paycheck along with steady benefits such as paid leave and health insurance. In contrast, freelancers earn variable project-based income, which can fluctuate significantly from one month to the next. While successful freelancers can charge high hourly rates during busy seasons, they must also manage their own savings and taxes during slower periods.",
        "Another key factor is daily work scheduling. Full-time staff typically follow fixed office hours, such as nine-to-five, which creates clear boundaries between work and personal life but limits daily flexibility. On the other hand, freelancers enjoy complete control over when and where they work, allowing them to choose their most productive hours and avoid exhausting commutes. However, without external office routines, remote freelancers must exercise strong self-discipline to prevent work from spilling into every evening.",
        "Finally, the two career paths differ sharply in career autonomy. In a traditional full-time role, tasks, promotions, and project priorities are largely supervisor-driven, meaning employees follow company policies and managerial direction. Conversely, freelancing is entirely self-directed; independent workers select their own clients, negotiate their own fees, and shape their personal brand. Yet whereas full-time employees benefit from built-in team mentorship, freelancers bear sole responsibility for finding clients and solving business problems.",
        "In conclusion, comparing full-time employment and freelancing across income stability, scheduling flexibility, and workplace autonomy reveals clear trade-offs rather than one universal winner. Ultimately, individuals who value predictable pay and structured teamwork thrive in full-time roles, whereas those who prize independence and flexible hours find greater satisfaction in freelancing."
      ]
    }
  },
  {
    id: "exam-5",
    shortTitle: "Exam Model 5",
    essayType: "Cause & Effect (Block)",
    focus: "Lectures 4, 5 & 10 Focus: Common Student Mistakes, Proofreading & Cause/Effect Block",
    title: "Exam Model 5 — Proofreading, Student Mistakes & Cause/Effect",
    coverage: ["Double Subjects", "Affect vs. Effect", "Modals & Tense", "Cause/Effect Block"],
    choose: [
      {
        q: "Which sentence avoids the 'Double Subject' mistake highlighted in Lecture 10 (Slide 4)?",
        options: [
          "Social media it can harm students' focus.",
          "Teenagers they are spending too much time online.",
          "Social media can harm students' focus if overused.",
          "Technology it has changed modern translation."
        ],
        answer: 2,
        why: "Lecture 10 (Slide 4): Never repeat a noun subject with a pronoun ('Social media it...', 'Teenagers they...')."
      },
      {
        q: "Choose the sentence that uses 'affect' or 'effect' CORRECTLY:",
        options: [
          "Staying up late affects on teenagers' health.",
          "Staying up late has an effect on teenagers' health.",
          "Staying up late effects teenagers' health negatively.",
          "Lack of sleep effect on students' grades."
        ],
        answer: 1,
        why: "Lecture 10 (Slide 4): Use 'affects' (verb, NO 'on') OR 'has an effect on' (noun + 'on')."
      },
      {
        q: "Which sentence follows the Modal Verb rule from Lecture 10 (Slide 4)?",
        options: [
          "Students should using time wisely.",
          "Students must to sleep at least seven hours.",
          "Students have to sleep early before exams.",
          "Students can improves their writing daily."
        ],
        answer: 2,
        why: "Lecture 10 (Slide 4): Modals take the bare infinitive ('should use', 'must sleep', 'can improve'); semi-modal 'have to' takes 'to + V.inf' ('have to sleep')."
      },
      {
        q: "Which expression is spelled and formatted CORRECTLY for formal academic essays?",
        options: [
          "Students spend alot of time online.",
          "Students shouldn't use contractions.",
          "The technology isn't always helpful.",
          "People use social media a lot."
        ],
        answer: 3,
        why: "Lecture 10 (Slide 4): Write 'a lot' (two words, never 'alot'), drop unnecessary 'The' before general concepts ('Technology'), and avoid contractions like 'isn't' and 'shouldn't'."
      },
      {
        q: "According to Lecture 10 (Slide 5), if a student writes 'THREE IDEAS (NO SUPPORTING DETAILS)', what must they fix?",
        options: [
          "Delete one idea so only two remain",
          "Support all three ideas with explanations, reasons, and examples",
          "Turn the essay into a single sentence",
          "Remove the topic sentence"
        ],
        answer: 1,
        why: "Lecture 10 (Slide 5): '2 ideas -> THREE SUPPORTING IDEAS' and 'THREE IDEAS (NO SUPPORTING DETAILS) -> SUPPORT MY IDEAS'."
      },
      {
        q: "The research team was forced to delay the trial ______ budget cuts and lack of staff.",
        options: ["because", "owing to", "therefore", "as a result"],
        answer: 1,
        why: "Lecture 5 (Slide 12, Q4): 'budget cuts and lack of staff' is a noun phrase, so 'owing to' is correct."
      },
      {
        q: "In Assignment 5 ('Lack of sleep'), why was 'sleeping late regularly lead to health problems' incorrect?",
        options: [
          "Because 'sleeping late' is a singular gerund subject and requires 'leads'",
          "Because 'regularly' cannot sit before a verb",
          "Because 'lead' must be 'leading'",
          "Because 'health problems' is singular"
        ],
        answer: 0,
        why: "Lecture 5 (Slide 25): Gerund subjects ('sleeping late', 'getting enough sleep', 'checking notifications') are always singular and take '-s' verbs in the present simple."
      },
      {
        q: "Which thesis statement has the 'Conflicting Subjects / Claims' problem?",
        options: [
          "Travelling abroad is very beneficial.",
          "TV commercials are annoying because they interrupt a good show, but they give a snack break.",
          "Walking is good for leg muscles.",
          "This essay evaluates budget plans."
        ],
        answer: 1,
        why: "Lecture 1&2 (Slide 22): It pulls in two opposing directions without a unified stance."
      },
      {
        q: "______ the severe weather forecast, the graduation ceremony was moved indoors.",
        options: ["Because of", "Since", "Although", "Thus"],
        answer: 0,
        why: "Lecture 5 (Slide 14): 'the severe weather forecast' is a noun phrase, requiring 'Because of' (whereas 'Since' needs a verb clause)."
      },
      {
        q: "What is the main advantage of including a paragraph title in assignments (Lecture 10, Slide 4)?",
        options: [
          "It replaces the topic sentence",
          "It follows academic formatting requirements and signals the topic clearly",
          "It allows you to skip indentation",
          "It replaces the concluding sentence"
        ],
        answer: 1,
        why: "Lecture 10 (Slide 4) explicitly reminds students to include the Title of the paragraph alongside formal grammar."
      }
    ],
    rewrite: [
      {
        tag: "Proofread: Double Subject & Verb",
        prompt: "The technology it have a big effect on how students study. <strong>(Fix all 3 errors)</strong>",
        answer: "<strong>Technology has</strong> a big effect on how students study.",
        note: "Fixes (Lecture 10, Slide 4): (1) Remove unnecessary <em>The</em> before general <em>Technology</em>; (2) remove double subject <em>it</em>; (3) singular subject takes <em>has</em>."
      },
      {
        tag: "Proofread: Modal & Spelling",
        prompt: "Teenagers shouldn't spending alot of time on screens before bed. <strong>(Fix all 3 errors for formal writing)</strong>",
        answer: "Teenagers <strong>should not spend a lot of</strong> time on screens before bed.",
        note: "Fixes (Lecture 10, Slide 4): (1) Expand contraction <em>shouldn't</em> &rarr; <em>should not</em>; (2) modal takes bare infinitive <em>spend</em>; (3) <em>alot</em> &rarr; <em>a lot of</em>."
      },
      {
        tag: "Proofread: Cause/Effect",
        prompt: "Lack of sleep can also affects students' mood, which make them anxious. <strong>(Fix both verb errors)</strong>",
        answer: "Lack of sleep can also <strong>affect</strong> students' mood, which <strong>makes</strong> them anxious.",
        note: "Fixes (Lecture 5, Slide 25): Modal <em>can</em> takes base verb <em>affect</em>; singular relative reference <em>which</em> takes <em>makes</em>."
      },
      {
        tag: "Cause Clause to Noun Phrase",
        prompt: "A medical computer system helps doctors because it can analyze patient history quickly. <strong>(Rewrite using: because of)</strong>",
        answer: "A medical computer system helps doctors <strong>because of its ability</strong> to analyze patient history quickly.",
        note: "Rule (Lecture 5, Slide 20): Replace the clause after <code>because</code> with a noun phrase after <code>because of</code>."
      },
      {
        tag: "Result Connector",
        prompt: "My company began offering flexible working hours. Productivity has increased. <strong>(Combine using: Hence)</strong>",
        answer: "My company began offering flexible working hours<strong>; hence,</strong> productivity has increased.",
        note: "Rule (Lecture 5, Slide 24): Use semicolon before and comma after <code>hence</code>."
      },
      {
        tag: "Fix Weak Thesis",
        prompt: "Air pollution in Egypt is bad. <strong>(Rewrite as a strong 3-part Thesis Statement based on Lecture 1&2)</strong>",
        answer: "Air pollution in Egypt has affected the country <strong>socially, politically, and economically</strong>.",
        note: "Rule (Lecture 1&2, Slide 19): Give specific dimensions that structure the essay's body paragraphs."
      }
    ],
    essay: {
      prompt: "Write a <strong>Cause and Effect essay</strong> using <strong>Block Organization</strong> on: <em>\"The Causes and Effects of Air Pollution in Major Cities.\"</em>",
      plan: "<strong>Intro:</strong> Hook + Background + Thesis (2 causes: vehicle emissions & industrial factories; 2 effects: respiratory illness & economic costs) &rarr; <strong>Body 1 (Cause 1):</strong> Traffic congestion &amp; older vehicles &rarr; <strong>Body 2 (Cause 2):</strong> Industrial factories &amp; energy production &rarr; <strong>Transition + Body 3 (Effect 1):</strong> Public health problems &rarr; <strong>Body 4 (Effect 2):</strong> Economic strain on healthcare &amp; tourism &rarr; <strong>Conclusion.</strong>",
      title: "The Causes and Effects of Air Pollution in Major Cities",
      paragraphs: [
        "Every morning, millions of commuters in major metropolitan areas wake up beneath a thick grey haze rather than a clear blue sky. Rapid urbanization and industrial growth have transformed modern cities into economic engines, yet they have also turned clean air into a rare resource. Urban air pollution is primarily caused by heavy vehicle emissions and unregulated industrial activity, and it results in serious public health crises and heavy economic losses.",
        "The leading cause of urban air pollution is the overwhelming number of gasoline-powered vehicles on city streets. As populations grow faster than public transit networks, commuters rely heavily on private cars, taxis, and older buses. Because these vehicles burn fossil fuels daily in slow-moving traffic jams, they release enormous clouds of carbon monoxide and fine toxic particles directly into residential neighborhoods.",
        "A second major cause is industrial manufacturing and fossil-fuel power generation near urban centers. Many factories burn coal, oil, or gas to keep production costs low, while lacking modern filtration systems on their smokestacks. Consequently, chemical fumes and soot drift across populated districts, compounding the pollution already created by highway traffic.",
        "While vehicle exhaust and factory emissions explain why urban skies turn hazy, the resulting consequences affect both human health and national economies. First, polluted air directly harms citizens' respiratory and cardiovascular health. Breathing contaminated air daily irritates the lungs and increases rates of asthma, chronic bronchitis, and heart disease, especially among children and elderly residents.",
        "Furthermore, severe air pollution places a heavy economic burden on affected cities. Governments must spend millions of dollars each year treating pollution-related illnesses, while businesses lose productivity when sick employees miss work. In addition, thick smog damages historic monuments and discourages international tourism, reducing vital local revenue.",
        "In conclusion, urban air pollution stems largely from excessive motor vehicle traffic and industrial emissions, and it damages both public health and economic stability. Investing in clean electric public transportation and enforcing strict factory emission filters are essential steps toward restoring breathable air in modern cities."
      ]
    }
  },
  {
    id: "exam-6",
    shortTitle: "Exam Model 6",
    essayType: "Compare & Contrast (Point-by-Point)",
    focus: "Lectures 9–10 Focus: 4 Grammar Rules, Sentence Combining, Comparison Signals & 5-Sentence Formula",
    title: "Exam Model 6 — Signal Words, 4 Grammar Rules & Point-by-Point Essay",
    coverage: ["4 Grammar Rules", "Sentence Combining", "5-Sentence Formula", "Comparison Linking Words"],
    choose: [
      {
        q: "Which of the following is Rule 1 of the 'Grammar & Punctuation Rules' in Lecture 10 (Slide 10)?",
        options: [
          "Never use a comma with 'while' or 'whereas'",
          "Always use a comma with subordinators 'while' and 'whereas'",
          "Always put a semicolon after 'whereas'",
          "Use 'whereas' only with noun phrases"
        ],
        answer: 1,
        why: "Lecture 10 (Slides 9–10): 'Always use a comma with subordinators while and whereas.'"
      },
      {
        q: "Which sentence follows Rule 2 ('Despite / In spite of + Noun / Gerund')?",
        options: [
          "Despite the company's net profit declined, sales increased.",
          "In spite of the rain was heavy, we went hiking.",
          "Despite 10 years of strict dieting, he struggled to lose weight.",
          "Despite he studied hard, he failed the test."
        ],
        answer: 2,
        why: "Lecture 10 (Slide 10): '10 years of strict dieting' is a noun phrase, making 'Despite' grammatically correct."
      },
      {
        q: "Identify the sentence that obeys Rule 4 (Conjunctive Adverbs punctuation):",
        options: [
          "Tuition at a community college is low on the other hand tuition at private schools is high.",
          "Tuition at a community college is low, on the other hand, tuition at private schools is high.",
          "Tuition at a community college is low; on the other hand, tuition at private schools is high.",
          "Tuition at a community college is low; on the other hand tuition at private schools is high."
        ],
        answer: 2,
        why: "Lecture 10 (Slide 10): Conjunctive adverbs (however, in contrast, on the other hand, similarly) require a semicolon before and a comma after."
      },
      {
        q: "In Lecture 10 (Slide 8), which subordinator 'requires a comma when showing comparison'?",
        options: ["both...and", "similar to", "just as", "neither...nor"],
        answer: 2,
        why: "Lecture 10 (Slide 8): 'Subordinators: as, just as (requires a comma when showing comparison)'."
      },
      {
        q: "______ studying abroad exposes students to a new culture, it can also cause temporary homesickness.",
        options: ["While", "Despite", "Likewise", "In spite of"],
        answer: 0,
        why: "Lecture 10 (Slide 2, Q2): 'studying abroad exposes...' is a full verb clause, so 'While' is required (Despite/In spite of take noun phrases)."
      },
      {
        q: "Electric cars produce zero daily emissions; ______, gasoline cars emit harmful greenhouse gases.",
        options: ["just as", "alike", "on the other hand", "similarly"],
        answer: 2,
        why: "Lecture 10 (Slide 2, Q3): 'on the other hand' expresses direct opposition between zero emissions and harmful gases."
      },
      {
        q: "In Lecture 10's '5-Sentence Point-by-Point Paragraph Formula', what is the job of Sentence 2?",
        options: [
          "Summarize the main idea",
          "Compare both subjects using a comparison signal word (similarity)",
          "Introduce a brand-new third topic",
          "State a final warning"
        ],
        answer: 1,
        why: "Lecture 10 (Slide 14): S1 = Topic Sentence, S2 = Similarity, S3 = Direct Contrast, S4 = Concession/Second Contrast, S5 = Concluding Sentence."
      },
      {
        q: "Which sentence breaks Rule 3 ('Do not use two contrast transition signals')?",
        options: [
          "Although he exercised daily, he did not lose weight.",
          "He exercised daily; however, he did not lose weight.",
          "Despite studying hard for the exam, however she failed to get an A.",
          "Even though the exam was hard, she passed."
        ],
        answer: 2,
        why: "Lecture 10 (Slide 12): Using 'Despite' AND 'however' together violates Rule 3."
      },
      {
        q: "______ the high cost of tuition at private universities, many students choose them for smaller class sizes.",
        options: ["Even though", "In spite of", "Whereas", "Although"],
        answer: 1,
        why: "Lecture 10 (Slide 2, Q5): 'the high cost of tuition at private universities' is a noun phrase, requiring 'In spite of'."
      },
      {
        q: "Which of the following words is a Comparison preposition that takes a noun?",
        options: ["like", "whereas", "however", "consequently"],
        answer: 0,
        why: "Lecture 10 (Slide 8): 'Prepositions & Verbs: like (+ noun), similar to, (be) alike, compare to/with'."
      }
    ],
    rewrite: [
      {
        tag: "Sentence Combining",
        prompt: "Item A: Solar energy is renewable and unlimited. Item B: Fossil fuels are limited and cause pollution. <strong>(Combine using: whereas)</strong>",
        answer: "Solar energy is renewable and unlimited<strong>, whereas</strong> fossil fuels are limited and cause environmental pollution.",
        note: "Rule (Lecture 10, Slides 10–11): Insert a comma before <code>whereas</code>."
      },
      {
        tag: "Sentence Combining",
        prompt: "Item A: Train travel allows passengers to relax and enjoy the landscape. Item B: Bus travel offers a scenic view of the countryside. <strong>(Combine using: similarly)</strong>",
        answer: "Train travel allows passengers to relax and enjoy the landscape<strong>; similarly,</strong> bus travel offers a scenic view of the countryside.",
        note: "Rule (Lecture 10, Slides 10–11): Semicolon before + comma after <code>similarly</code>."
      },
      {
        tag: "Sentence Combining",
        prompt: "Item A: Public transport in major cities can be crowded during peak hours. Item B: Many commuters prefer taking the subway to avoid highway traffic. <strong>(Combine using: despite)</strong>",
        answer: "<strong>Despite being crowded</strong> during peak hours, many commuters prefer taking the subway to avoid highway traffic.",
        note: "Rule (Lecture 10, Slides 10–11): Follow <code>despite</code> with a gerund (<code>being crowded</code>) or noun phrase."
      },
      {
        tag: "Find & Fix Mistake",
        prompt: "Coffee contains caffeine whereas herbal tea is caffeine-free. <strong>(Correct the punctuation)</strong>",
        answer: "Coffee contains caffeine<strong>,</strong> whereas herbal tea is caffeine-free.",
        note: "Rule (Lecture 10, Slide 12): Always place a comma before <code>whereas</code>."
      },
      {
        tag: "Find & Fix Mistake",
        prompt: "In spite of the rain was heavy, we went hiking in the mountains. <strong>(Correct the grammar error)</strong>",
        answer: "In spite of <strong>the heavy rain</strong>, we went hiking in the mountains. <em>(Or: <strong>Although</strong> the rain was heavy...)</em>",
        note: "Rule (Lecture 10, Slide 12): <code>In spite of</code> requires a noun phrase/gerund, not a full clause."
      },
      {
        tag: "Guided Outlining",
        prompt: "<em>Thesis:</em> Although working from home and working in an office both require commitment, they differ in scheduling flexibility, workspace environment, and social interaction. <strong>(Write the 3 Point-by-Point Body Headings)</strong>",
        answer: "<strong>A. Point 1:</strong> Scheduling flexibility (home vs. office) &bull; <strong>B. Point 2:</strong> Workspace environment (home vs. office) &bull; <strong>C. Point 3:</strong> Social interaction (home vs. office).",
        note: "Rule (Lecture 10, Slide 6): Body paragraph headings must follow the exact order previewed in the thesis."
      }
    ],
    essay: {
      prompt: "Write a 5-paragraph <strong>Compare and Contrast essay</strong> using the <strong>Point-by-Point Organizational Pattern</strong> on: <em>\"Reading Physical Textbooks vs. Reading E-Books in University Education.\"</em>",
      plan: "<strong>Intro:</strong> Hook + Background + Thesis (3 factors: reading comfort/eye health, portability/search convenience, and study/note-taking habits) &rarr; <strong>Body 1:</strong> Physical &amp; Eye Comfort &rarr; <strong>Body 2:</strong> Portability &amp; Instant Search &rarr; <strong>Body 3:</strong> Note-Taking &amp; Retention &rarr; <strong>Conclusion.</strong>",
      title: "Physical Textbooks vs. E-Books in Modern University Education",
      paragraphs: [
        "Walk through any campus library today, and you will notice students reading thick printed volumes beside classmates scrolling through glowing tablets. Although digital technology has rapidly introduced e-books to modern higher education, physical textbooks remain remarkably popular across university campuses. Both printed textbooks and e-books provide essential course content and allow students to highlight key information, yet they differ significantly in reading comfort, portability, and note-taking habits.",
        "First, physical textbooks and e-books differ noticeably in physical reading comfort. Reading on a bright digital screen for several consecutive hours often causes severe eye strain, dryness, and headaches, especially when studying late at night. In contrast, paper pages reflect ambient light gently, making long reading sessions far easier on the eyes. While e-books offer adjustable font sizes that help some readers, many students still prefer printed pages for extended exam preparation.",
        "Second, the two formats vary sharply in portability and search convenience. A single lightweight tablet or laptop can store dozens of heavy textbooks at once, whereas carrying four printed volumes across campus quickly becomes tiring. Moreover, e-books offer instant keyword searching, allowing learners to locate specific definitions or formulas in seconds. Conversely, finding a single detail inside a thick paper book requires flipping manually through the index and pages.",
        "Finally, physical books and digital texts encourage different study and note-taking experiences. Although digital readers include typing and highlighting tools, e-book devices frequently tempt students with incoming notifications and distracting browser tabs. On the other hand, physical textbooks eliminate screen distractions and allow readers to flip naturally between chapters and jot handwritten margin notes, which many educators link to stronger memory recall.",
        "In conclusion, while both printed textbooks and e-books deliver reliable academic knowledge, they serve different student priorities. Choosing between the two formats ultimately depends on whether a university learner values digital portability and instant searchability or distraction-free reading comfort."
      ]
    }
  },
  {
    id: "exam-7",
    shortTitle: "Exam Model 7",
    essayType: "Compare & Contrast (Block)",
    focus: "Lectures 1–10 Focus: Mixed Thesis, Coherence, Compare/Contrast Block & Signal Precision",
    title: "Exam Model 7 — Mixed Review + Compare & Contrast (Block Pattern)",
    coverage: ["Thesis Improvement", "Compare/Contrast Block", "Signal Precision", "Proofreading"],
    choose: [
      {
        q: "Which of the following is the BEST thesis statement about technology and critical thinking?",
        options: [
          "Technology is important in our lives.",
          "Technology has changed education in many ways.",
          "Although digital technology gives university students greater access to information, excessive dependence on it can reduce independent learning and critical thinking.",
          "This essay will explain how technology works."
        ],
        answer: 2,
        why: "Lecture 1&2 (Slide 26): Option C is specific, balanced, and arguable; A and B are too broad, and D is an announcement."
      },
      {
        q: "Which sentence correctly uses 'both...and' with parallel structure?",
        options: [
          "Both swimming and to run improve cardiovascular health.",
          "Both swimming and running improve cardiovascular health.",
          "Swimming and running are both improve cardiovascular health.",
          "Both swimming as well as running improve health."
        ],
        answer: 1,
        why: "Lecture 10 (Slides 8 & 13): 'both...and' joins parallel grammatical forms (gerund + gerund: 'Both swimming and running...')."
      },
      {
        q: "In Lecture 8 (Slide 17), how do Japan and the United States differ in 'Scale of Innovation'?",
        options: [
          "Japan focuses on miniature items like transistors, whereas the U.S. produces large-scale items like airplanes.",
          "Japan builds only airplanes, whereas the U.S. builds only transistors.",
          "Neither country innovates in technology.",
          "Both avoid consumer electronics."
        ],
        answer: 0,
        why: "Lecture 8 (Slide 17): 'Japanese innovation focuses on miniature items like transistors, while the U.S. produces large-scale items like airplanes.'"
      },
      {
        q: "Which connector is used in Lecture 10 (Slide 9) to connect 'unexpected results'?",
        options: ["whereas", "similarly", "however", "likewise"],
        answer: 2,
        why: "Lecture 10 (Slide 9): Unexpected Results use 'however, although, even though, despite, in spite of' (while Direct Opposition uses 'in contrast, on the other hand, whereas, while')."
      },
      {
        q: "Choose the sentence that does NOT violate any grammar rule:",
        options: [
          "Although he exercised every day, but he did not lose weight.",
          "San Francisco is cool during the summer, whereas Los Angeles is generally hot.",
          "The math exam was easy; although, the history test was hard.",
          "Despite the rain was heavy, we hiked."
        ],
        answer: 1,
        why: "Lecture 10 (Slide 10): Comma before 'whereas' follows Rule 1; all other choices break Rules 2 or 3 or the '; although,' trap."
      },
      {
        q: "What should NEVER appear in a concluding paragraph (Lectures 1&2, 3)?",
        options: [
          "A transition signal such as 'In conclusion'",
          "A paraphrase of the thesis statement",
          "A completely new major argument that wasn't discussed in the body",
          "A prediction or recommendation"
        ],
        answer: 2,
        why: "Lecture 3 (Slide 20): Conclusions remind readers of existing main points and leave final thoughts—never introduce brand-new body arguments."
      },
      {
        q: "According to Lecture 5 (Slide 3), why was 'checking notifications constantly create a state of mental alertness' wrong?",
        options: [
          "'Checking notifications' is a singular gerund subject and needs 'creates'",
          "'Mental alertness' should be plural",
          "'Constantly' must be deleted",
          "'Notifications' cannot be used with 'checking'"
        ],
        answer: 0,
        why: "Lecture 5 (Slide 3): A gerund phrase acting as the subject ('checking notifications') is singular and takes 'creates'."
      },
      {
        q: "Which pair of signals BOTH require a noun phrase rather than a clause?",
        options: [
          "Although / Since",
          "Despite / Due to",
          "Whereas / While",
          "However / Therefore"
        ],
        answer: 1,
        why: "Lectures 5 & 10: 'Despite' (contrast) and 'Due to' (cause) are prepositional connectors followed by a noun phrase or gerund."
      },
      {
        q: "What is the primary goal of a Hook sentence at the start of an essay?",
        options: [
          "To state all three subtopics in detail",
          "To catch the reader's interest immediately",
          "To replace the background sentences",
          "To summarize the essay"
        ],
        answer: 1,
        why: "Lecture 1&2 (Slide 16): Hook = catches the reader's interest; Background = general idea; Thesis = states main point."
      },
      {
        q: "In Lecture 10 (Slide 2, Q1), complete the sentence: 'Both online classes and traditional lectures require self-discipline; ______, students in both formats must manage their study time effectively.'",
        options: ["in contrast", "although", "similarly", "whereas"],
        answer: 2,
        why: "Lecture 10 (Slide 2, Q1): Both halves express similarity, and the semicolon + comma structure requires the transition adverb 'similarly'."
      }
    ],
    rewrite: [
      {
        tag: "Improve Conflicting Thesis",
        prompt: "TV commercials are annoying because they interrupt a good show, but they provide an opportunity to take a snack break. <strong>(Rewrite into a unified, non-conflicting Thesis)</strong>",
        answer: "Although TV commercials offer viewers a brief pause, their frequent interruptions, loud volume changes, and repetitive slogans largely spoil the viewing experience.",
        note: "Rule (Lecture 1&2, Slide 22): Resolve conflicting claims by taking one clear, consistent stance."
      },
      {
        tag: "Compare Signal",
        prompt: "Online courses teach academic material. Classroom courses teach academic material. <strong>(Combine using: not only...but also)</strong>",
        answer: "<strong>Not only</strong> online courses <strong>but also</strong> traditional classroom courses teach essential academic material.",
        note: "Rule (Lecture 10, Slide 8): Use the coordinator <code>not only...but also</code> with parallel noun phrases."
      },
      {
        tag: "Grammar Rule 2",
        prompt: "Although the company's net profit declined last year, its overall sales increased. <strong>(Rewrite using: Despite)</strong>",
        answer: "<strong>Despite the decline in the company's net profit last year</strong> (or <em>Despite its net profit declining last year</em>), its overall sales increased.",
        note: "Rule (Lecture 10, Slide 10): Convert the clause after <code>Although</code> into a noun phrase or gerund after <code>Despite</code>."
      },
      {
        tag: "Cause/Effect Rewrite",
        prompt: "Seals can see while hunting in dark ocean depths because they have very large eyes. <strong>(Rewrite using: Thanks to)</strong>",
        answer: "Seals can see while hunting in dark ocean depths <strong>thanks to their very large eyes</strong>.",
        note: "Rule (Lecture 5, Slide 24): <code>Thanks to</code> + noun phrase works naturally for a beneficial trait."
      },
      {
        tag: "Proofread Sentence",
        prompt: "People who steals identities does a lot of damage before victims notices it. <strong>(Fix all 3 subject-verb agreement errors)</strong>",
        answer: "People who <strong>steal</strong> identities <strong>do</strong> a lot of damage before victims <strong>notice</strong> it.",
        note: "Fixes: Plural subjects (<em>People</em>, <em>who</em> referring to <em>People</em>, <em>victims</em>) all take base plural verbs without <code>-s</code>."
      },
      {
        tag: "Point-by-Point Sentence",
        prompt: "Write a <strong>Sentence 3 (Direct Contrast)</strong> comparing studying alone vs. studying in a group using <code>whereas</code>.",
        answer: "Studying alone gives learners complete control over their pace and quiet concentration<strong>, whereas</strong> studying in a group encourages lively discussion and immediate peer help.",
        note: "Rule (Lecture 10, Slide 14): Direct contrast compares Subject A vs. Subject B on a single factor with a comma before <code>whereas</code>."
      }
    ],
    essay: {
      prompt: "Write a <strong>Compare and Contrast essay</strong> using the <strong>Block Organizational Pattern</strong> on: <em>\"Studying Alone vs. Studying in a Group.\"</em>",
      plan: "<strong>Intro:</strong> Hook + Background + Thesis &rarr; <strong>Body 1 (Block 1: Similarities):</strong> Shared academic goals, need for preparation, active review &rarr; <strong>Transition + Body 2 (Block 2: Differences):</strong> Distraction vs. quiet focus, individual pace vs. shared ideas/peer motivation &rarr; <strong>Conclusion.</strong>",
      title: "Studying Alone vs. Studying in a Group",
      paragraphs: [
        "Every semester before final exams, university libraries fill up with two distinct kinds of students: solitary learners wearing headphones at quiet desks, and lively study groups gathered around shared tables. Choosing the most effective study environment can strongly influence how deeply a student understands difficult material. Although studying alone and studying in a group share common academic goals and demand serious preparation, they differ significantly in concentration levels, learning pace, and peer collaboration.",
        "First, both solo and group study methods share essential academic purposes and habits. Regardless of setting, both approaches aim to help students master lecture concepts, retain key details, and perform confidently on exams. Furthermore, both methods work effectively only when learners arrive prepared with organized notes, textbooks, and clear study targets. In addition, both approaches require active engagement—such as summarizing chapters or testing memory—rather than passively skimming slides.",
        "Although both study styles aim for academic mastery, they differ sharply in how learners experience focus, pacing, and collaboration. Studying alone provides a quiet, distraction-free atmosphere where individuals set their own pace and spend extra time on personal weak spots. In contrast, group sessions can occasionally drift into off-topic conversations and force everyone to follow a shared schedule. On the other hand, studying in a group allows peers to quiz one another, explain confusing topics from fresh angles, and maintain motivation—benefits that solitary learners often miss.",
        "In conclusion, while both independent study and group study build exam readiness through dedicated preparation, their differences in quiet focus and peer interaction make each suited to different situations. Ultimately, combining solo reading for deep concentration with occasional group review for active discussion offers students the best of both worlds."
      ]
    }
  },
  {
    id: "exam-8",
    shortTitle: "Exam Model 8",
    essayType: "Cause & Effect (Block)",
    focus: "Comprehensive Final Mock Exam (Covering All 10 Lectures)",
    title: "Exam Model 8 — Comprehensive Final Mock Exam (Lectures 1–10)",
    coverage: ["All 10 Lectures", "Thesis & Coherence", "Cause & Contrast Signals", "Cause/Effect Essay"],
    choose: [
      {
        q: "According to Lecture 1&2's grading table, how many marks out of 100 are allocated to the Final Exam?",
        options: ["25 marks", "40 marks", "50 marks", "60 marks"],
        answer: 2,
        why: "Lecture 1&2 (Slide 4): Final Exam = 50 marks, Quizzes = 25 (10 + 15), Year's Work = 25 (15 + 10 project)."
      },
      {
        q: "In Lecture 1&2 (Slide 11), why was 'Social media is very popular today' criticized as a concluding sentence?",
        options: [
          "It was indented",
          "It introduced a vague, off-topic idea instead of restating the topic sentence or giving a final call",
          "It used a transition signal",
          "It gave a warning"
        ],
        answer: 1,
        why: "Lecture 1&2 (Slides 10–11): A concluding sentence must restate the topic sentence or offer a final call (suggestion, opinion, prediction, warning)."
      },
      {
        q: "Which sentence correctly uses a transition signal between a Cause and an Effect?",
        options: [
          "The roads were flooded; due to, the match was cancelled.",
          "The roads were flooded; therefore, the match was cancelled.",
          "Because the roads were flooded, therefore the match was cancelled.",
          "The roads were flooded, therefore the match was cancelled."
        ],
        answer: 1,
        why: "Lecture 5 (Slides 16 & 18): Use semicolon before and comma after 'therefore'—never combine 'Because' with 'therefore' or omit the semicolon."
      },
      {
        q: "Which statement is a PROVEN FACT (supported by a verifiable statistic and source) rather than an opinion or unproven claim?",
        options: [
          "Identity theft is more serious than any other type of theft.",
          "Most people do not report identity theft to the police.",
          "In 2003, 60 percent of identity theft victims did not notify the police, according to the FTC.",
          "Punishment for identity thieves is not severe enough."
        ],
        answer: 2,
        why: "Lecture 3 (Slide 18): #8 supplies an exact percentage (60%), year (2003), and named source (FTC)."
      },
      {
        q: "Which of the following uses 'just as' with correct punctuation to show comparison?",
        options: [
          "Just as Tokyo has fast trains Cairo is expanding its metro network.",
          "Just as Tokyo has fast trains, Cairo is expanding its metro network.",
          "Just as; Tokyo has fast trains, Cairo is expanding its metro network.",
          "Just as of Tokyo's fast trains, Cairo is expanding."
        ],
        answer: 1,
        why: "Lecture 10 (Slide 8): Subordinator 'just as' requires a comma when showing comparison between two clauses."
      },
      {
        q: "Identify the error in: 'Although he studied hard for the exam, yet he did not get full marks.'",
        options: [
          "Missing semicolon before 'Although'",
          "Using two contrast signals ('Although' and 'yet') together",
          "'studied' should be 'studying'",
          "'for the exam' is a clause"
        ],
        answer: 1,
        why: "Lecture 10 (Slide 10, Rule 3): Never use two contrast signals together in one sentence."
      },
      {
        q: "Which sentence has NO grammar or style errors for academic writing?",
        options: [
          "Alot of students doesn't sleep enough.",
          "Students must to manage their time wisely.",
          "Getting enough sleep is essential because it helps students concentrate.",
          "The technology affects on students' habits."
        ],
        answer: 2,
        why: "Lectures 5 & 10: Singular gerund 'Getting enough sleep' takes 'is', and singular 'it' takes 'helps'. Options A, B, and D contain 'Alot/doesn't', 'must to', and 'The technology/affects on'."
      },
      {
        q: "What distinguishes Point-by-Point Organization from Block Organization in a Compare/Contrast essay?",
        options: [
          "Point-by-Point has no thesis statement",
          "Point-by-Point organizes each body paragraph around one shared criterion/factor comparing A and B side-by-side",
          "Point-by-Point never uses contrast signal words",
          "Block Organization uses five body paragraphs for one point"
        ],
        answer: 1,
        why: "Lecture 9 (Slides 6–8): Point-by-Point is factor-driven, analyzing Subject A vs. Subject B within each factor paragraph."
      },
      {
        q: "In Lecture 5's Cause Signal Words chart, why does 'for' differ from 'because'?",
        options: [
          "'for' takes a noun phrase while 'because' takes a clause",
          "You MUST use a comma before 'for', and MUST NOT use a comma before 'because'",
          "'for' introduces an effect while 'because' introduces a cause",
          "'for' cannot join clauses"
        ],
        answer: 1,
        why: "Lecture 5 (Slide 19 Note): 'When used in this way, for has the same meaning as because. However, you MUST use a comma in front of for, and you MUST NOT use a comma in front of because.'"
      },
      {
        q: "Which order correctly represents the 5-Sentence Point-by-Point Paragraph Blueprint (Lecture 10, Slide 14)?",
        options: [
          "Hook &rarr; Quote &rarr; Warning &rarr; Thesis &rarr; Example",
          "Topic Sentence &rarr; Similarity &rarr; Direct Contrast &rarr; Concession/Second Contrast &rarr; Concluding Sentence",
          "Concluding Sentence &rarr; Similarity &rarr; Cause &rarr; Effect &rarr; Title",
          "Topic Sentence &rarr; Cause 1 &rarr; Cause 2 &rarr; Effect 1 &rarr; Hook"
        ],
        answer: 1,
        why: "Lecture 10 (Slide 14): S1 Topic Sentence, S2 Similarity, S3 Direct Contrast, S4 Concession/Second Contrast, S5 Concluding Sentence."
      }
    ],
    rewrite: [
      {
        tag: "Cause/Effect Signal",
        prompt: "For being a learning tool, computer helps children to master math and language skills. <strong>(Rewrite correctly using: since)</strong>",
        answer: "The computer is a valuable learning tool <strong>since it helps</strong> children to master math and language skills.",
        note: "Rule (Lecture 5, Slide 20 &amp; Lecture 6, Slide 3): Use a full subject+verb clause after <code>since</code>."
      },
      {
        tag: "Punctuation Rule 4",
        prompt: "Living in a small town is quiet and affordable, however living in a big city offers more jobs. <strong>(Fix the punctuation error)</strong>",
        answer: "Living in a small town is quiet and affordable<strong>; however,</strong> living in a big city offers more jobs.",
        note: "Rule (Lecture 10, Slide 10): Place a semicolon (not a comma) before conjunctive adverb <code>however</code>."
      },
      {
        tag: "Contrast Clause to NP",
        prompt: "Even though online courses are convenient, some students miss classroom interaction. <strong>(Rewrite using: In spite of)</strong>",
        answer: "<strong>In spite of the convenience of online courses</strong>, some students miss classroom interaction.",
        note: "Rule (Lecture 10, Slide 10): Follow <code>In spite of</code> with a noun phrase."
      },
      {
        tag: "Assignment 5 Style Fix",
        prompt: "Because students are exhausted, so they cannot concentrate during exams. <strong>(Fix the connector mistake)</strong>",
        answer: "<strong>Because</strong> students are exhausted<strong>,</strong> they cannot concentrate during exams.",
        note: "Rule (Lecture 5, Slide 25): Never pair <code>Because</code> and <code>so</code> together."
      },
      {
        tag: "Improve Purpose Thesis",
        prompt: "The aim of this essay is to compare small stores and megastores. <strong>(Rewrite as a strong Thesis Statement)</strong>",
        answer: "Although small local stores and megastores both serve everyday shoppers, they differ sharply in product pricing, selection variety, and personalized customer service.",
        note: "Rule (Lecture 1&2, Slide 21 &amp; Lecture 10, Slide 16): Replace the announcement with a specific, parallel thesis."
      },
      {
        tag: "Paragraph Final Call",
        prompt: "<em>Topic Sentence:</em> Balanced daily exercise protects university students from chronic stress. <strong>(Write a Concluding Sentence that offers a Suggestion)</strong>",
        answer: "Therefore, students should schedule at least thirty minutes of brisk walking or sport into their daily routine to keep stress under control.",
        note: "Rule (Lecture 1&2, Slide 10): A 'final call' conclusion can offer a clear, practical suggestion."
      }
    ],
    essay: {
      prompt: "Write a <strong>Cause and Effect essay</strong> using <strong>Block Organization</strong> on: <em>\"The Causes and Effects of Academic Stress Among University Students.\"</em>",
      plan: "<strong>Intro:</strong> Hook + Background + Thesis (2 causes: heavy academic deadlines &amp; financial/future pressure; 2 effects: physical/mental exhaustion &amp; reduced academic performance) &rarr; <strong>Body 1 (Cause 1):</strong> Tight deadlines &amp; heavy exam loads &rarr; <strong>Body 2 (Cause 2):</strong> Financial worries &amp; career pressure &rarr; <strong>Transition + Body 3 (Effect 1):</strong> Headaches, insomnia &amp; anxiety &rarr; <strong>Body 4 (Effect 2):</strong> Burnout &amp; lower grades &rarr; <strong>Conclusion.</strong>",
      title: "The Causes and Effects of Academic Stress Among University Students",
      paragraphs: [
        "University life is often described as an exciting chapter of personal growth and intellectual discovery, yet behind smiling campus photos, many students silently struggle under overwhelming pressure. As academic competition intensifies, stress has become one of the most common challenges facing modern undergraduates. Academic stress among university students is primarily caused by demanding coursework deadlines and anxiety about future careers, and it results in serious physical exhaustion and declining classroom performance.",
        "One major cause of university stress is the constant accumulation of heavy coursework and overlapping exam deadlines. Students frequently juggle five or six courses at once, each requiring weekly readings, group projects, and timed quizzes. Because assignments often fall due during the same weeks, undergraduates feel trapped in an endless cycle of catching up, leaving little time for rest or hobbies.",
        "A second significant cause is financial strain and pressure regarding post-graduation careers. Many students worry about rising tuition fees, textbook costs, or supporting themselves through part-time jobs while studying. In addition, fierce competition in the modern job market leads undergraduates to fear that even a single low grade could harm their future opportunities, thereby multiplying their daily anxiety.",
        "While heavy workloads and career pressures explain why stress builds so rapidly, the resulting consequences take a painful toll on students' bodies and academic outcomes. First, prolonged stress triggers physical and mental exhaustion. Stressed learners frequently suffer from tension headaches, stomach discomfort, and insomnia, because an anxious mind refuses to relax even late at night.",
        "Furthermore, chronic stress ironically damages the very academic performance students are working so hard to protect. When learners feel mentally burned out, their concentration drops and their memory weakens during exams. As a result, exhausted students make careless errors, procrastinate on assignments, and lose motivation toward their studies.",
        "In conclusion, academic stress among university students stems from relentless deadlines and career anxiety, and it harms both physical well-being and educational achievement. By setting realistic weekly goals, making time for hobbies, and exercising regularly, students can control stress before it controls their university years."
      ]
    }
  }
];
