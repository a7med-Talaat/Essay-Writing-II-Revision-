const LECTURES = [
  {
    id: "lec-1-2",
    shortTitle: "Lectures 1 & 2",
    subtitle: "Course Rules, Paragraph Sandwich, Essay Structure & Thesis",
    file: "Files/Lectures-1&2.pdf",
    pages: 31,
    kicker: "Essay Writing II • Lectures 1 & 2",
    title: "Foundations of Academic Writing: Paragraphs, Essays & Thesis Statements",
    toc: [
      "01. Course Rules & Grading",
      "02. Paragraph Sandwich Model",
      "03. Paragraph Unity Critique",
      "04. Essay Structure & Log Home",
      "05. Thesis Statements & 4 Pitfalls",
      "06. All Practice Exercises Solved"
    ],
    sections: [
      {
        heading: "1. Course Overview, Grading Breakdown & Class Rules (Slides 1–5)",
        html: `
          <div class="callout">
            <strong>Course:</strong> Essay Writing II &bull; <strong>Instructor:</strong> Amal Akram &bull; <strong>Department:</strong> English Language Department, Ahram Canadian University (ACU) &bull; <strong>Microsoft Teams Code:</strong> <code>i45xfa0</code>
          </div>
          <p>Before diving into writing, the first lecture establishes exactly how your grade is calculated and what habits keep you on track all semester:</p>
          <table>
            <thead>
              <tr><th>Assessment Component</th><th>Marks (Out of 100)</th><th>What It Covers</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Final Exam</strong></td><td><strong>50 marks</strong></td><td>Written end-of-semester exam testing essay structure, thesis writing, signal words, and full essays.</td></tr>
              <tr><td><strong>Quizzes</strong></td><td><strong>25 marks</strong></td><td><strong>Quiz 1:</strong> 10 marks &bull; <strong>Quiz 2:</strong> 15 marks.</td></tr>
              <tr><td><strong>Year's Work</strong></td><td><strong>25 marks</strong></td><td><strong>Tasks / Assignments / Attendance &amp; Participation:</strong> 15 marks &bull; <strong>Project:</strong> 10 marks.</td></tr>
            </tbody>
          </table>
          <div class="instructor-note">
            <strong>Every Classroom Rule Matters (Slide 5):</strong>
            <ul>
              <li><strong>Punctuality (15-Minute Rule):</strong> Arriving up to 15 minutes late is accepted. Arriving more than 15 minutes late counts as a <em>late arrival</em>, and <strong>two late arrivals equal one full absence</strong>.</li>
              <li><strong>Questions:</strong> Save questions until the end of each section—questions are always welcome after each section is explained.</li>
              <li><strong>Assignments &amp; Late Penalty:</strong> Submit all tasks and assignments on time. Submitting late automatically deducts <strong>half (50%) of the assignment mark</strong>.</li>
              <li><strong>Paper Format (Important Detail!):</strong> Assignments <strong>MUST be submitted on A4 papers</strong> (not small notebook sheets or torn spiral paper).</li>
              <li><strong>Materials &amp; Participation:</strong> Bring your own notebook and pen to every lecture, and actively engage in discussions and idea sharing.</li>
            </ul>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> بص يا سيدي اول محاضرة بتعرفك نظام المادة والدرجات والقواعد من الاخر المادة من 100 درجة الفاينال لوحده عليه 50 درجة وكويز 1 عليه 10 درجات وكويز 2 عليه 15 درجة واعمال السنة عليها 25 درجة متقسمين 15 درجة للتاسكات والغياب والمشاركة و10 درجات للبروجيكت وكود التيمز بتاع المادة i45xfa0 نيجي بقي لقواعد السكشن والمحاضرة مسموح تتاخر ربع ساعة بس لو اتاخرت اكتر من ربع ساعة بتتحسب تاخير وكل تاخيرين يتحسبوا غياب كامل ولو سلمت الواجب متاخر بيتخصم نص الدرجة على طول وكمان الواجب لازم يتسلم على ورق A4 مينفعش ورق كراسة متقطع ولازم تجيب معاك كشكول وقلم وبتسال بعد ما الدكتورة تخلص كل جزء</div>
        `
      },
      {
        heading: "2. How to Write a Paragraph: The Sandwich Model (Slides 6–10)",
        html: `
          <p>Think of a paragraph like a <strong>hamburger / sandwich</strong>. A sandwich needs a top bun to introduce it, rich filling in the middle to give it substance, and a bottom bun to hold everything together so nothing falls out. Every well-organized paragraph has these <strong>3 basic parts</strong>:</p>

          <div class="sentence-breakdown">
            <div class="sentence-row">
              <span class="sentence-label">Part 1: Top Bun — The Topic Sentence (Slide 8)</span>
              <p style="margin-top:0.4rem;">The <strong>topic sentence</strong> is the <strong>first (opening) sentence</strong> of your paragraph. It tells the reader what the entire paragraph is going to be about—its <strong>main idea</strong>.</p>
              <ul>
                <li><strong>Two ingredients of a great topic sentence:</strong> (1) the <strong>Topic</strong> (who or what you are writing about) + (2) the <strong>Controlling Idea</strong> (the specific angle, claim, or limit you are putting on that topic).</li>
                <li><strong>Formatting Rule — Indentation:</strong> The first line of a paragraph <strong>ALWAYS needs to be indented</strong> (leave a small space—about 5 spaces or one Tab—from the left margin before writing the first word).</li>
              </ul>
              <div class="example-box">
                <strong class="ex-label">Example (Bono):</strong> <code>&nbsp;&nbsp;&nbsp;&nbsp;</code><em>There are many reasons that I find the singer Bono from the band U2 a great leader.</em><br />
                &bull; <strong>Topic:</strong> the singer Bono from U2<br />
                &bull; <strong>Controlling Idea:</strong> there are many reasons he is a great leader (so every sentence after this MUST prove why he is a great leader!).
              </div>
              <div class="example-box">
                <strong class="ex-label">More Examples:</strong><br />
                &bull; <em>Reading books before bed improves sleep quality in three ways.</em> (Topic: reading before bed; Controlling idea: improves sleep in 3 ways)<br />
                &bull; <em>Learning a second language offers major career advantages.</em> (Topic: second language; Controlling idea: career advantages)
              </div>
              <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> الدكتورة هنا بتشبه البراجراف بالسندوتش فيه عيش من فوق وحشو في النص وعيش من تحت اول حاجة العيش اللي فوق هو ال topic sentence يعني اول جملة في البراجراف ودي بتقول للقارئ البراجراف كله هيتكلم عن ايه بالظبط ودايما لازم تسيب مسافة صغيرة في اول سطر اللي هي indent والجملة دي بتتكون من حاجتين الموضوع نفسه والفكرة اللي بتحكمه يعني لما تقول بونو قائد عظيم يبقى كل الجمل اللي جاية لازم تثبت ليه هو قائد عظيم مش تخرج بره الموضوع</div>
            </div>

            <div class="sentence-row">
              <span class="sentence-label">Part 2: The Filling — Supporting Sentences + Elaboration (Slide 9)</span>
              <p style="margin-top:0.4rem;"><strong>Supporting sentences</strong> form the middle of the paragraph right after the topic sentence. Their job is to <strong>add information about the topic</strong> and <strong>explain the controlling idea in detail</strong>. As Slide 9's diagram shows, strong writers pair each <strong>Supporting Sentence</strong> with <strong>Elaboration</strong> (never leave a point bare!).</p>
              <p>You can build supporting details using <strong>four tools</strong>—here is an example of each:</p>
              <ul>
                <li><strong>1. Definitions</strong> (explaining what a key term means):<br />
                  <em>Example:</em> "Melatonin is a natural hormone that signals the brain that it is time to sleep."</li>
                <li><strong>2. Reasons</strong> (explaining <em>why</em> something is true):<br />
                  <em>Example:</em> "First, Bono is very caring <strong>because he works to help poor people</strong>."</li>
                <li><strong>3. Explanations</strong> (explaining <em>how</em> something happens step-by-step):<br />
                  <em>Example:</em> "Second, he is very determined <strong>as he works to raise money and doesn't stop until he achieves his goal</strong>."</li>
                <li><strong>4. Examples</strong> (giving concrete, real-world proof):<br />
                  <em>Example:</em> "Third, he has good communication skills, <strong>which allow him to talk with anyone from regular people to world leaders</strong>."</li>
              </ul>
              <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> الحشو اللي في نص السندوتش هو ال supporting sentences ودي الجمل اللي بتيجي بعد ال topic sentence وبتشرح الفكرة الرئيسية بالتفصيل يعني ماينفعش ترمي فكرة وتسكت لازم تشرحها وتديها تفاصيل والتفاصيل دي بتيجي باربع طرق يا اما تعريف لحاجة غريبة يا اما سبب يعني ليه الكلام ده بيحصل يا اما شرح للطريقة ازاي ده بيحصل يا اما مثال واقعي زي ما الدكتورة شرحت في مثال بونو انه حنين عشان بيساعد الفقراء ومصمم عشان بيفضل يجمع فلوس لحد ما يوصل لهدفه وبيعرف يتكلم مع الناس كلها لحد رؤساء العالم</div>
            </div>

            <div class="sentence-row">
              <span class="sentence-label">Part 3: Bottom Bun — The Concluding Sentence (Slide 10)</span>
              <p style="margin-top:0.4rem;">Just like a <strong>"Closed"</strong> sign on a shop door, the <strong>concluding sentence</strong> is the final sentence of a paragraph. It signals to the reader that you have finished developing this point. You have <strong>2 ways</strong> to write it:</p>
              <ol>
                <li><strong>Option 1 — Restatement:</strong> Rewrite the topic sentence in <strong>different words</strong> (same core meaning, fresh phrasing—do not copy-paste word-for-word).<br />
                  <div class="example-box">
                    <strong class="ex-label">Example:</strong><br />
                    &bull; <em>Topic Sentence:</em> "There are many reasons that I find the singer Bono from the band U2 a great leader."<br />
                    &bull; <em>Restatement Conclusion:</em> "This is why I believe he is a great leader." <em>(Note: Slide 8 prints "This why..." as a minor typo—in formal writing always include "is": "This is why...").</em><br />
                    &bull; <em>Another Restatement Example:</em> If your topic sentence is <em>"Daily exercise strengthens both the body and the mind,"</em> restate it as <em>"For these reasons, regular physical activity is essential for overall physical and mental health."</em>
                  </div>
                </li>
                <li><strong>Option 2 — Final Call:</strong> Leave the reader with a memorable closing thought that does one of these four things:
                  <ul>
                    <li><strong>Offer a suggestion:</strong> <em>"Therefore, university students should set aside thirty minutes each evening for offline reading."</em></li>
                    <li><strong>Give an opinion:</strong> <em>"In my opinion, Bono's dedication makes him one of the most inspiring public figures alive."</em></li>
                    <li><strong>Make a prediction:</strong> <em>"If schools adopt these study habits, student exam scores will steadily improve over the coming years."</em></li>
                    <li><strong>Carry a warning:</strong> <em>"Unless teenagers reduce late-night screen use, chronic fatigue will continue to harm their grades."</em></li>
                  </ul>
                </li>
              </ol>
              <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> العيش اللي تحت في السندوتش هو ال concluding sentence ودي اخر جملة في البراجراف وبتدي اشارة للقارئ ان الكلام خلص زي يافطة مقفول على المحل عندك طريقتين تكتبها بيهم الطريقة الاولى انك تعيد صياغة ال topic sentence بكلمات تانية بس بنفس المعنى من غير ما تنقلها بالحرف والطريقة التانية اسمها final call يعني تدي جملة ختامية فيها يا اما نصيحة واقتراح يا اما رايك الشخصي يا اما توقع للي هيحصل قدام يا اما تحذير لو الناس ماخدتش بالها</div>
            </div>
          </div>
        `
      },
      {
        heading: "3. Evaluating a Paragraph: 'Is This a Good Paragraph?' (Slide 11)",
        html: `
          <div class="practice-box">
            <div class="practice-header">
              <strong>Slide 11 Diagnostic Paragraph — Sentence-by-Sentence Breakdown</strong>
              <button class="toggle-ans-btn" type="button">Show Instructor Critique &amp; Fixed Version</button>
            </div>
            <p><em>"Social media can affect students' academic performance. Students can communicate with their classmates online. Some students spend many hours using social media. Social media can also help students find educational materials. Students may therefore waste time instead of studying. Social media is very popular today."</em></p>
            <div class="answer-panel" hidden>
              <p><strong>Verdict: <span class="tag-bad">No — Weak Unity &amp; Weak Conclusion</span></strong> Let's examine every single sentence to see why:</p>
              <ol>
                <li><strong>Sentence 1 (Topic Sentence):</strong> <em>"Social media can affect students' academic performance."</em> — "Affect" is vague because it doesn't say whether the effect is <em>negative</em>, <em>positive</em>, or <em>both</em>.</li>
                <li><strong>Sentence 2:</strong> <em>"Students can communicate with their classmates online."</em> — Sounds positive/helpful, with no transition word linking it to S1.</li>
                <li><strong>Sentence 3:</strong> <em>"Some students spend many hours using social media."</em> — Shifts suddenly toward a negative habit without explaining how it links to S2.</li>
                <li><strong>Sentence 4:</strong> <em>"Social media can also help students find educational materials."</em> — Jumps back to a positive benefit! Now the paragraph has lost focus.</li>
                <li><strong>Sentence 5:</strong> <em>"Students may therefore waste time instead of studying."</em> — Uses <em>"therefore"</em>, which logically refers back to S3 (spending many hours), NOT S4 (finding educational materials)! Putting S4 in between breaks coherence.</li>
                <li><strong>Sentence 6 (Conclusion):</strong> <em>"Social media is very popular today."</em> — Completely off-topic as a conclusion! It introduces a new general fact instead of restating the topic sentence or offering a final call.</li>
              </ol>
              <p><strong>How an A+ Unified Version Looks (Negative Focus):</strong><br />
              <em>"&nbsp;&nbsp;&nbsp;&nbsp;Excessive use of social media can negatively affect students' academic performance. First, many students spend hours scrolling through feeds instead of reviewing their lessons. As a result, they often lose concentration and procrastinate on important assignments. Moreover, late-night browsing reduces sleep quality, leaving learners too tired to focus in morning lectures. Therefore, students must limit their daily screen time to protect their university grades."</em></p>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> هنا الدكتورة حطت براجراف عن السوشيال ميديا وبتسالك هل ده براجراف حلو ولا لا والاجابة لا خالص عشان مفكك ومفيهوش وحدة موضوع الجملة التانية بتقول الطلاب بيتواصلوا مع صحابهم ودي ميزة وبعدها الجملة التالتة بتقول بيضيعوا ساعات كتير وبعدها الرابعة بترجع تقول بيساعدهم يلاقوا مواد تعليمية والخامسة تقول عشان كده بيضيعوا وقت يعني كلمة therefore في الجملة الخامسة تايهة ومش منطقية عشان الجملة الرابعة دخلت في النص واخر جملة بتقول السوشيال ميديا مشهورة جدا النهاردة ودي جملة ختام فاشلة لانها فتحت فكرة جديدة خالص بدل ما تقفل الموضوع</div>
        `
      },
      {
        heading: "4. From Paragraph to Essay: Essay Structure (Slides 12–16)",
        html: `
          <p>Slide 13 uses a <strong>tree diagram</strong> and Slide 14 uses an <strong>elaborate log home</strong> analogy to show that an essay is simply a <strong>mini-essay (paragraph) expanded into multiple rooms</strong>:</p>
          <table>
            <thead>
              <tr><th>Single Paragraph</th><th>Full 5-Paragraph Essay</th><th>How It Expands</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Topic Sentence</strong></td><td><strong>Introductory Paragraph (with Thesis Statement)</strong></td><td>Instead of 1 sentence, you get a whole paragraph: Hook + Background + Thesis.</td></tr>
              <tr><td><strong>3 Supporting Sentences</strong></td><td><strong>3 Body Paragraphs (Supporting Paragraphs)</strong></td><td>Each supporting idea gets its own full paragraph (with its own topic sentence, supporting details, and concluding sentence).</td></tr>
              <tr><td><strong>Concluding Sentence</strong></td><td><strong>Concluding Paragraph</strong></td><td>Instead of 1 closing sentence, you get a full closing paragraph summarizing the essay.</td></tr>
            </tbody>
          </table>

          <div class="grid-2">
            <div class="mini-card">
              <h4>A. The Introductory Paragraph (3 Elements — Slide 16)</h4>
              <p>An introduction moves from general to specific like a funnel:</p>
              <ol>
                <li><strong>Hook:</strong> Catches the reader's interest in the very first sentence.<br />
                  <em>Example (Question Hook):</em> "Have you ever wondered how clean our cities would be if every citizen recycled daily?"<br />
                  <em>Example (Fact Hook):</em> "Every year, millions of tons of plastic enter the world's oceans."</li>
                <li><strong>Background Information:</strong> Gives a general idea and context connecting the hook to your thesis.<br />
                  <em>Example:</em> "Over the past few decades, rapid industrial growth and disposable lifestyles have placed severe pressure on natural ecosystems."</li>
                <li><strong>Thesis Statement:</strong> States the <strong>main point of the essay</strong> and usually previews <strong>three subtopics</strong>.<br />
                  <em>Example:</em> "Individuals can help protect the environment by reducing plastic waste, conserving household energy, and using public transportation."</li>
              </ol>
            </div>
            <div class="mini-card">
              <h4>B. Body Paragraphs &amp; C. Concluding Paragraph (Slide 15)</h4>
              <p>Every strong body paragraph follows <strong>6 rules</strong>:</p>
              <ul>
                <li><strong>Topic sentence</strong> in each paragraph (matching one thesis subtopic).</li>
                <li><strong>Supporting points</strong> (examples, reasons, stats) for each main point.</li>
                <li><strong>Logical order</strong> (e.g., time order, order of importance, or logical division).</li>
                <li><strong>Clear transitions</strong> connecting paragraphs together (<em>First</em>, <em>In addition</em>, <em>Finally</em>).</li>
                <li><strong>Balanced length:</strong> Keep body paragraphs roughly <strong>3 to 5 sentences each</strong> (do not write 12 sentences in Body 1 and 2 sentences in Body 2).</li>
                <li><strong>Concluding sentence</strong> at the end of each body paragraph.</li>
              </ul>
              <p style="margin-top:0.5rem;"><strong>The Concluding Paragraph:</strong> Summarizes your topic and leaves the reader with a finished impression.</p>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> المقال هو عبارة عن براجراف كبر وبقى بيت خشب كبير فيه اوض كتير يعني ال topic sentence بتتحول لفقرة مقدمة كاملة فيها ثلاث حاجات اول حاجة ال hook ودي جملة تشد القارئ زي سؤال او رقم مفاجئ تاني حاجة شوية خلفية عامة عن الموضوع تالت حاجة ال thesis statement ودي اهم جملة في المقال كله وبتقول الفكرة الرئيسية وغالبا بتحدد تلات نقط فرعية كل نقطة فرعية من التلاتة دول هتبقى لوحدها body paragraph كاملة من تلات لخمس جمل متوازنين وفيها انتقالات واضحة واخر حاجة خالص فقرة الخاتمة اللي بتلخص الموضوع</div>
        `
      },
      {
        heading: "5. Mastering the Thesis Statement & 4 Common Problems (Slides 17–22)",
        html: `
          <p>Slide 18 defines the <strong>Thesis Statement</strong> with four key facts:</p>
          <ul>
            <li>It is the sentence that <strong>tells the main idea of an essay</strong>.</li>
            <li>It can express an <strong>opinion</strong> (<em>"Universities should require..."</em>), an <strong>argument</strong> (<em>"Remote work boosts productivity more than..."</em>), or a <strong>provable claim/fact</strong> (<em>"Air pollution in Egypt has affected..."</em>).</li>
            <li>It usually comes <strong>at or near the end of the introductory paragraph</strong>.</li>
            <li>It gives the readers a clear idea of <strong>what the paper will be about</strong>.</li>
          </ul>

          <div class="callout tip">
            <strong>Examples of Good Thesis Statements (Slide 19):</strong>
            <ul>
              <li><em>Topic idea:</em> "Successful Civil Engineers have different skills." &rarr; <strong>Full Thesis:</strong> <em>"Civil engineers can successfully treat environmental problems because of their knowledge, professional skills, intellectual skills, and participation in community activities."</em><br />
              <small>Why it works: It names the exact subject (civil engineers), what they achieve (treat environmental problems), and the exact points the body paragraphs will explain.</small></li>
              <li><em>Topic:</em> "Consequences of Air pollution in Egypt" &rarr; <strong>Full Thesis:</strong> <em>"Air pollution in Egypt has affected the country socially, politically, and economically."</em><br />
              <small>Why it works: It sets up a crystal-clear 3-body-paragraph roadmap: Body 1 = social effects, Body 2 = political effects, Body 3 = economic effects.</small></li>
            </ul>
          </div>

          <p><strong>The 4 Common Problems in Writing a Thesis (Slides 20–22) — With Exact Fixes:</strong></p>
          <div class="sentence-breakdown">
            <div class="sentence-row">
              <span class="tag-bad">Problem 1</span> <strong>Too Broad (Too general, vague, not specific enough):</strong><br />
              <em>Slide Example:</em> "Travelling abroad is very beneficial."<br />
              <strong>Why it is a problem:</strong> Words like <em>"very beneficial"</em>, <em>"good"</em>, <em>"important"</em>, or <em>"interesting"</em> are empty—they don't tell the reader <em>how</em> or <em>why</em>.<br />
              <div class="example-box"><strong class="ex-label">Fixed:</strong> <em>"Studying abroad benefits university students by strengthening their cross-cultural communication, building personal independence, and expanding future career opportunities."</em></div>
            </div>

            <div class="sentence-row">
              <span class="tag-bad">Problem 2</span> <strong>Too Limited (Simple facts, observation, dead-end):</strong><br />
              <em>Slide Example:</em> "Walking is a good exercise for the muscles."<br />
              <strong>Why it is a problem:</strong> It is a narrow, obvious fact—once you say it, there is nothing left to argue or expand into three full body paragraphs.<br />
              <div class="example-box"><strong class="ex-label">Fixed:</strong> <em>"Regular brisk walking is one of the most accessible daily exercises because it strengthens leg muscles, improves cardiovascular endurance, and reduces mental stress."</em></div>
            </div>

            <div class="sentence-row">
              <span class="tag-bad">Problem 3</span> <strong>Statement of Purpose / Announcements (Slide 21):</strong><br />
              <strong>What it is:</strong> A sentence that announces the purpose, scope, or direction of the paper <em>without</em> stating your actual conclusions or argument. All 4 examples on Slide 21 make this mistake:<br />
              <ul>
                <li><em>"This essay describes the four steps required to register a student organization on campus."</em> &rarr; <span class="tag-good">Fix</span> <em>"Registering a student organization on campus requires careful planning through four sequential steps: gathering member signatures, drafting a constitution, securing a faculty advisor, and obtaining university approval."</em></li>
                <li><em>"The aim of this essay is to compare between architectural and structural systems."</em> &rarr; <span class="tag-good">Fix</span> <em>"Although architectural and structural systems both shape modern buildings, they differ fundamentally in aesthetic priorities, load-bearing design, and material selection."</em></li>
                <li><em>"The objective of this essay is to discuss how engineers influenced environmental problems."</em> &rarr; <span class="tag-good">Fix</span> <em>"Modern engineers play a decisive role in solving environmental problems through renewable energy design, waste-reduction technologies, and sustainable urban planning."</em></li>
                <li><em>"This essay evaluates budget plans prepared by project managers."</em> &rarr; <span class="tag-good">Fix</span> <em>"Effective budget plans prepared by project managers prevent costly project delays by forecasting risks, allocating resources accurately, and tracking milestone expenses."</em></li>
              </ul>
            </div>

            <div class="sentence-row">
              <span class="tag-bad">Problem 4</span> <strong>Conflicting Subjects / Claims (Slide 22):</strong><br />
              <em>Slide Example:</em> "TV commercials are annoying because they interrupt watching a good show, <strong>but</strong> they provide an opportunity to take a snack break."<br />
              <strong>Why it is a problem:</strong> Saying something is annoying <em>and</em> useful with an unguided <em>"but"</em> splits your thesis into two contradictory claims—should your essay attack commercials or praise them?<br />
              <div class="example-box"><strong class="ex-label">Fixed:</strong> <em>"TV commercials disrupt viewer enjoyment by breaking narrative tension, repeating identical messages, and lengthening program runtimes."</em> (Or, if keeping a deliberate concession: <em>"Although TV commercials offer viewers a brief break, their frequent interruptions and repetitive ads largely ruin the viewing experience."</em>)</div>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> ال thesis statement هي الجملة اللي بتلخص فكرة المقال كله وبتقعد في اخر المقدمة وممكن تعبر عن راي او حجة او حقيقة متقسمة لاجزاء واضحة زي مثال تلوث الهوا في مصر اللي اثر اجتماعيا وسياسيا واقتصاديا فكده القارئ عرف ان المقال تلات فقرات وكل فقرة هتمسك ناحية بس خلي بالك فيه اربع مشاكل بتبوظ ال thesis اول مشكلة انها تبقى واسعة اوي زي السفر مفيد جدا طب مفيد في ايه بالظبط تاني مشكلة تبقى ضيقة وميتة زي المشي مفيد للعضلات ودي حقيقة بسيطة متفتحش مقال تالت مشكلة انك تعلن نيتك وتقول هذا المقال يناقش او يهدف الى وده غلط انت لازم تقول النتيجة او رايك على طول رابع مشكلة انك تناقض نفسك في نفس الجملة وتقول الاعلانات مزعجة بس فرصة ناكل سناك كده القارئ مش فاهم انت مع ولا ضد</div>
        `
      },
      {
        heading: "6. Complete Practice Solutions & Model Writing (Slides 23–30)",
        html: `
          <div class="practice-box">
            <div class="practice-header">
              <strong>Slides 24, 26, 28, 29 &amp; 30 — Every Question Explained</strong>
              <button class="toggle-ans-btn" type="button">Show All Solutions &amp; Models</button>
            </div>
            <ul>
              <li><strong>Slide 24 (WWII Prompt):</strong> <em>"Discuss the social, political and economic effects of World War II on the United States."</em> Compare Option A vs. Option B.</li>
              <li><strong>Slide 26 (Identify the Good Thesis):</strong> Option A vs. Option B vs. Option C (Technology).</li>
              <li><strong>Slide 28 (Improve 5 Weak Thesis Statements):</strong> Social media, Online learning, Technology in education, Translation &amp; AI, ChatGPT.</li>
              <li><strong>Slide 29 (Introductory Paragraph):</strong> <em>"Translation is affected by technology"</em></li>
              <li><strong>Slide 30 (5-Paragraph Essay):</strong> <em>"What can people do to help protect the environment?"</em></li>
            </ul>
            <div class="answer-panel" hidden>
              <p><strong>1. Slide 24 (Option A vs. Option B):</strong></p>
              <ul>
                <li><strong>Option A</strong> (<em>"World War II was a costly war that had a major impact on the economy of the United States"</em>) is <strong>incomplete</strong>—the prompt asks for <em>social, political, AND economic</em> effects, but Option A mentions only the economy!</li>
                <li><strong>Option B</strong> (<em>"World War II not only affected the economy of the United States, but also altered the role of the American government and the American people forever."</em>) is <strong>correct</strong>—<em>economy</em> = economic, <em>American government</em> = political, <em>American people</em> = social!</li>
              </ul>

              <p><strong>2. Slide 26 (A vs. B vs. C):</strong></p>
              <ul>
                <li><strong>A</strong> (<em>"Technology is important in our lives."</em>) &rarr; Too broad/vague.</li>
                <li><strong>B</strong> (<em>"Technology has changed education in many ways."</em>) &rarr; Still too broad ("in many ways" doesn't specify how or argue a point).</li>
                <li><strong>C</strong> (<em>"Although digital technology gives university students greater access to information, excessive dependence on it can reduce independent learning and critical thinking."</em>) &rarr; <strong>Best!</strong> Specific group (university students), clear tension, and arguable subtopics (independent learning &amp; critical thinking).</li>
              </ul>

              <p><strong>3. Slide 28 (Improving All 5 Weak Statements):</strong></p>
              <ol>
                <li><em>"Social media is popular among university students."</em> (Too limited/simple fact) &rarr; <strong>Improved:</strong> <em>"Heavy daily social media use among university students harms their academic focus, sleep schedule, and real-world communication skills."</em></li>
                <li><em>"Online learning has advantages and disadvantages."</em> (Too broad/vague) &rarr; <strong>Improved:</strong> <em>"Although online learning provides flexible scheduling and affordable access, it often weakens peer collaboration and practical hands-on engagement."</em></li>
                <li><em>"Technology is important in education."</em> (Too broad) &rarr; <strong>Improved:</strong> <em>"Classroom technology improves modern education by enabling interactive lessons, instant research access, and personalized student feedback."</em></li>
                <li><em>"Translation is affected by artificial intelligence."</em> (Too broad/passive) &rarr; <strong>Improved:</strong> <em>"Artificial intelligence has reshaped professional translation by speeding up routine text processing, lowering translation costs, and shifting human translators toward cultural editing."</em></li>
                <li><em>"Students should use ChatGPT."</em> (Too vague/unsupported claim) &rarr; <strong>Improved:</strong> <em>"University students should use ChatGPT responsibly as a brainstorming and grammar-checking tool rather than an essay generator, because over-reliance weakens critical thinking and risks academic plagiarism."</em></li>
              </ol>

              <p><strong>4. Slide 29 Model Introductory Paragraph ("Translation is affected by technology"):</strong><br />
              <em>"[Hook] In an increasingly globalized world, messages cross borders in seconds, making fast and accurate translation more vital than ever. [Background] For centuries, translators relied solely on printed dictionaries and manual research to bridge linguistic gaps. Today, however, digital CAT tools, cloud glossaries, and neural machine translation have transformed how texts are processed worldwide. [Thesis] Although modern translation technology dramatically increases speed and consistency, human translators remain indispensable for preserving cultural nuance, idiomatic accuracy, and emotional tone."</em></p>

              <p><strong>5. Slide 30 Essay Blueprint ("What can people do to help protect the environment?"):</strong><br />
              &bull; <strong>Intro Thesis:</strong> <em>"Everyday citizens can significantly protect the environment by reducing single-use plastics, conserving household energy and water, and choosing eco-friendly transportation."</em><br />
              &bull; <strong>Body 1:</strong> Reducing single-use plastics (reusable bags/bottles, recycling).<br />
              &bull; <strong>Body 2:</strong> Conserving energy and water (LED bulbs, unplugging devices, shorter showers).<br />
              &bull; <strong>Body 3:</strong> Eco-friendly transportation (walking, cycling, public transit, carpooling).<br />
              &bull; <strong>Conclusion:</strong> Signal end + summarize the 3 actions + final warning/call to preserve the planet for future generations.</p>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> دي تدريبات المحاضرة الاولى والتانية في سؤال الحرب العالمية التانية اخترنا Option B عشان السؤال طالب التاثيرات الاجتماعية والسياسية والاقتصادية وOption A اتكلم عن الاقتصاد بس وساب الباقي وفي سؤال التكنولوجيا اخترنا C عشان محددة وفيها فكرة نقدر نناقشها مش كلام عايم زي A و B وبعدين في سلايد 28 عندك خمس جمل ضعيفة زي ان التكنولوجيا مهمة في التعليم او الطلاب لازم يستخدموا شات جي بي تي وعشان نحسنهم لازم نزود اسباب وتفاصيل واضحة تبني عليها المقال كله</div>
        `
      }
    ]
  },
  {
    id: "lec-3",
    shortTitle: "Lecture 3",
    subtitle: "Body Coherence, Facts vs Opinions & Conclusions",
    file: "Files/Lecture-3.pdf",
    pages: 22,
    kicker: "Essay Writing II • Lecture 3",
    title: "Body Paragraphs, Essay Coherence, Facts vs. Opinions & Concluding Paragraphs",
    toc: [
      "01. Thesis Problems Recap",
      "02. Body Paragraphs & Three Keys to Coherence",
      "03. Model Essay: Aggressive Drivers",
      "04. Facts vs. Opinions & Proving Claims",
      "05. Concluding Paragraphs & Stress Model"
    ],
    sections: [
      {
        heading: "1. Recap: Thesis Statement Common Problems & Practice (Slides 3–10)",
        html: `
          <p>Slides 3–10 review the 4 Thesis Problems from Lectures 1 &amp; 2 (<strong>Too Broad</strong>, <strong>Too Limited</strong>, <strong>Statement of Purpose</strong>, <strong>Conflicting Claims</strong>) plus the WWII Option A/B question, the Technology MCQ, and the introductory paragraph prompt on <em>"Translation is affected by technology."</em></p>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> اول عشر سلايدات في المحاضرة التالتة عبارة عن مراجعة سريعة على عيوب ال thesis الاربعة اللي خدناها في المحاضرة الاولى والتانية مع نفس التدريبات عشان الدكتورة تتاكد ان الناس فاهمة تكتب thesis قوية قبل ما تدخل في جسم المقال</div>
        `
      },
      {
        heading: "2. Body Paragraphs & How to Make Your Essay Coherent (Slides 11–14)",
        html: `
          <p><strong>Coherence</strong> means that every sentence and paragraph sticks together smoothly in a logical flow so the reader never gets lost. Slide 12 explains the four core rules of <strong>Body Paragraphs</strong>:</p>
          <ul>
            <li>They <strong>develop the essay's topic</strong> and <strong>support/prove the main points</strong> in your thesis.</li>
            <li>They function just like <strong>supporting sentences in a paragraph</strong>—except expanded into full paragraphs.</li>
            <li>The main topic is <strong>divided into smaller subtopics</strong>.</li>
            <li>Each subtopic is discussed in <strong>a separate body paragraph</strong> (never mix two unrelated subtopics into one body paragraph!).</li>
          </ul>

          <div class="callout tip">
            <strong>The Three Keys to Organizing a Coherent Logical Division Essay (Slide 13):</strong>
            <ol>
              <li><strong>Divide into Subtopics:</strong> Break your topic into clear subtopics, and discuss each subtopic in a <em>separate paragraph</em>.</li>
              <li><strong>Signal Logical Division in Your Thesis:</strong> Write a thesis statement that tells the reader the topic splits into multiple parts (e.g., <em>"in several dangerous ways"</em>, <em>"for three main reasons"</em>, or naming the 3 subtopics directly).</li>
              <li><strong>Use Transitions Between Paragraphs:</strong> Place transition words or transition phrases at the start of each body paragraph to guide your reader from one subtopic to the next.</li>
            </ol>
          </div>

          <div class="sentence-breakdown">
            <div class="sentence-row">
              <span class="sentence-label">Model Analysis — "Aggressive Drivers" (Slide 14)</span>
              <p style="margin-top:0.4rem;">Look closely at how Slide 14's textbook model achieves 100% coherence across its introduction and three body paragraphs:</p>
              <ul>
                <li><strong>Introductory Paragraph:</strong> <em>"The number of vehicles on freeways and streets is growing at an alarming rate. This increase of motor vehicles is creating hazardous conditions. Moreover, drivers are in such a rush to get to their destinations that many become angry or impatient with other motorists who are too slow or who are in their way. <strong>Aggressive drivers react foolishly toward others in several dangerous ways.</strong>"</em><br />
                <small>&rarr; Notice the thesis statement at the end: <em>"in several dangerous ways"</em> prepares the reader for 3 separate ways!</small></li>
                <li><strong>Body Paragraph 1 (Transition Words):</strong> <em>"<strong>One way</strong> an angry driver may react is to cut off another motorist."</em> (+ supporting sentences explaining how cutting off causes collisions).</li>
                <li><strong>Body Paragraph 2 (Transition Words):</strong> <em>"<strong>Another way</strong> is to tailgate the other car."</em> (+ supporting sentences explaining tailgating—driving dangerously close behind another vehicle).</li>
                <li><strong>Body Paragraph 3 (Transition Phrase — Echo Bridge):</strong> <em>"<strong>In addition to cutting off and tailgating other cars,</strong> aggressive drivers often use rude language or gestures to show their anger."</em><br />
                <small>&rarr; <strong>Instructor Tip:</strong> Notice how Body 3 uses a <em>transition phrase</em> that briefly repeats Body 1 (<em>cutting off</em>) and Body 2 (<em>tailgating</em>) before introducing Body 3 (<em>rude language/gestures</em>)! That linking bridge makes an essay read effortlessly.</small></li>
              </ul>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> هنا بنتعلم ازاي تخلي المقال مترابط ومنطقي ودي اسمها coherence يعني القارئ يتنقل من فقرة للتانية من غير ما يتوه وعشان تعمل ده عندك تلات مفاتيح اول مفتاح تقسم الموضوع لعناصر فرعية وكل عنصر في فقرة لوحده تاني مفتاح تكتب thesis بتبين التقسيمة دي تالت مفتاح تستخدم روابط انتقال بين الفقرات بص على مثال السواقين المتهورين المقدمة ختمت انهم بيتصرفوا بطرق خطيرة فقرة 1 بدات بكلمة One way فقرة 2 بدات ب Another way وفقرة 3 جمعت اللي فات كله وقالت بالاضافة لقطع الطريق واللزق في العربيات بيعملوا كذا وده بيخلي الربط بين الفقرات عظمة</div>
        `
      },
      {
        heading: "3. Facts vs. Opinions & Why Facts Need Proof (Slides 15–19)",
        html: `
          <p>To write convincing body paragraphs, you must know the difference between a <strong>Fact</strong> and an <strong>Opinion</strong>—and understand how to prove factual claims with evidence.</p>
          <div class="grid-2">
            <div class="mini-card">
              <h4>Fact</h4>
              <p>A <strong>true statement that you can prove</strong> objectively through observation, measurement, or reliable records.</p>
              <ul>
                <li><em>Slide Examples:</em> "Pizza is a kind of food." / "California is a state." / "Mount St. Helens is a volcano." / "Cali is the capital of Colombia." <em>(Instructor note: Slide 15 uses this sentence to illustrate a factual-claim format, though geographically Bogotá is Colombia's capital and Cali is a major Colombian city.)</em></li>
              </ul>
            </div>
            <div class="mini-card">
              <h4>Opinion</h4>
              <p>Something a person <strong>thinks, feels, or believes</strong>. Two reasonable people can disagree on an opinion because it expresses a personal preference or value judgment.</p>
              <ul>
                <li><em>Slide Examples:</em> "Football is boring." / "Saturday is the best day of the week!" / "English is an easy language to learn." (Slide 16—some learners find English easy, others find spelling/idioms hard!)</li>
              </ul>
            </div>
          </div>

          <div class="callout warn">
            <strong>Important Rule — "Facts Need Proof" (Slides 16–17):</strong>
            <p style="margin:0.35rem 0;">Consider the statement: <em>"Cigarettes are addictive."</em> It is a fact, NOT just an opinion—yet your readers may still doubt it or want to know <em>how</em> and <em>how much</em>. In academic writing, you must prove factual claims using <strong>specific supporting details</strong> of <strong>three types</strong>:</p>
            <ol>
              <li><strong>Examples:</strong> Concrete real-life illustrations (e.g., <em>"Many lifelong smokers try patches, gum, and counseling multiple times before successfully quitting."</em>)</li>
              <li><strong>Statistics:</strong> Verified numbers, percentages, and research figures (e.g., <em>"According to health surveys, nearly 70% of adult smokers express a desire to quit, yet fewer than 1 in 10 succeed each year."</em>)</li>
              <li><strong>Quotations:</strong> Exact words from experts or official reports (e.g., <em>"As the U.S. Surgeon General reported, 'Nicotine is as addictive as heroin or cocaine.'"</em>)</li>
            </ol>
          </div>

          <div class="practice-box">
            <div class="practice-header">
              <strong>Slide 18 Practice: Classify Statements 1–9 (Identity Theft)</strong>
              <button class="toggle-ans-btn" type="button">Show Item-by-Item Analysis (1–9)</button>
            </div>
            <ol>
              <li>People who steal identities do a lot of damage before their victims become aware of it.</li>
              <li>Punishment for identity thieves is not severe enough.</li>
              <li>Last year, the losses of victims totaled more than $7 billion.</li>
              <li>Identity theft is more serious than any other type of theft.</li>
              <li>Identity theft is increasing at a rapid pace.</li>
              <li>In 2000, 31,000 cases of identity theft were reported to the Federal Trade Commission (FTC); in 2003, the number was 210,000.</li>
              <li>Most people do not report identity theft to the police.</li>
              <li>In 2003, 60 percent of identity theft victims did not notify the police, according to the FTC.</li>
              <li>Identity theft happens to ordinary people, not just to the wealthy.</li>
            </ol>
            <div class="answer-panel" hidden>
              <ol>
                <li><strong>Fact needing proof:</strong> A factual claim about timing/damage, but too general until backed by examples or figures (like #3).</li>
                <li><strong>Opinion:</strong> Uses the subjective value judgment <em>"not severe enough"</em>—different people disagree on what punishment is "enough."</li>
                <li><strong>Specific Proven Fact (Statistic):</strong> Verifiable figure (<em>more than $7 billion</em>).</li>
                <li><strong>Opinion:</strong> <em>"more serious than any other type of theft"</em> is a personal value judgment (someone else might argue violent robbery or home burglary is more serious).</li>
                <li><strong>Fact needing proof:</strong> Claims a rapid increase—needs numbers to prove it (and #6 provides that exact proof!).</li>
                <li><strong>Specific Proven Fact (Statistic + Source):</strong> Exact FTC numbers (31,000 in 2000 &rarr; 210,000 in 2003) that prove #5!</li>
                <li><strong>Fact needing proof:</strong> General claim about reporting behavior—needs a percentage to prove it (and #8 provides that proof!).</li>
                <li><strong>Specific Proven Fact (Statistic + Source):</strong> Exact FTC statistic (60% in 2003) that proves #7!</li>
                <li><strong>Fact needing proof:</strong> Verifiable demographic fact, which should be supported with examples or income statistics of victims.</li>
              </ol>
            </div>
          </div>

          <div class="practice-box">
            <div class="practice-header">
              <strong>Slide 19 Practice: Write a Supporting Paragraph ("Computers cannot be compared to human brains.")</strong>
              <button class="toggle-ans-btn" type="button">Show Complete Model Paragraph</button>
            </div>
            <p>Task: Using the given topic sentence, write a complete, unified supporting paragraph.</p>
            <div class="answer-panel" hidden>
              <p><strong>Model Supporting Paragraph:</strong><br />
              <em>&nbsp;&nbsp;&nbsp;&nbsp;Computers cannot be compared to human brains. First, the human brain possesses genuine emotional intelligence and empathy, which allow people to comfort a grieving friend or understand unspoken feelings—something a machine running code can never experience. Second, human minds are capable of original creativity and intuition, enabling artists, writers, and scientists to invent completely new ideas rather than merely remixing existing data. Finally, the human brain learns and adapts effortlessly to unexpected real-world situations without needing software updates or external programming. For these reasons, although computers process calculations faster, they remain tools rather than equals to the human brain.</em></p>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> الجزء ده بيفرقلك بين الحقيقة والراي الحقيقة يعني كلام صح وتقدر تثبته بدليل زي ان كاليفورنيا ولاية انما الراي حاجة شخص بيحسها او بيعتقدها زي ان الكورة مملة او الانجليزي سهل بس في نقطة مهمة اوي حتى الحقيقة نفسها محتاجة دليل يثبتها عشان القارئ يصدقك يعني لو قلت السجاير بتسبب ادمان لازم تجيب تلات حاجات تثبت كلامك يا اما امثلة يا اما احصائيات وارقام يا اما اقتباسات من خبراء زي ما شفت في تدريب سرقة الهوية رقم 2 و4 اراء عشان فيها تقييم شخصي اما رقم 3 و6 و8 دول حقايق متثبتة بارقام ومصادر رسمية</div>
        `
      },
      {
        heading: "4. The Concluding Paragraph & 'Controlling Stress' Practice (Slides 20–21)",
        html: `
          <p>The <strong>conclusion</strong> is the final paragraph of your essay. Slide 20 teaches that every effective conclusion accomplishes <strong>three exact purposes</strong>:</p>
          <div class="sentence-breakdown">
            <div class="sentence-row">
              <span class="sentence-label">Purpose 1: Signal the End of the Essay</span>
              Begin your conclusion with a clear <strong>transition signal</strong> so the reader knows the essay is wrapping up.<br />
              <em>Examples:</em> <code>In conclusion,</code> &bull; <code>To summarize,</code> &bull; <code>In summary,</code> &bull; <code>In brief,</code> &bull; <code>All in all,</code>
            </div>
            <div class="sentence-row">
              <span class="sentence-label">Purpose 2: Remind Your Reader of Your Main Points</span>
              You can do this in <strong>one of two ways</strong> (never copy your intro word-for-word!):
              <ul>
                <li><strong>Method A — Summarize your subtopics:</strong> Briefly recap the 2–3 main ideas from your body paragraphs.</li>
                <li><strong>Method B — Paraphrase your thesis:</strong> Restate your thesis statement using fresh vocabulary and sentence structure.</li>
              </ul>
            </div>
            <div class="sentence-row">
              <span class="sentence-label">Purpose 3: Leave Your Reader With Final Thoughts</span>
              End on a strong note—a recommendation, prediction, warning, or broader reflection on why the topic matters in real life.
            </div>
          </div>

          <div class="practice-box">
            <div class="practice-header">
              <strong>Slide 21 Practice: Write a Concluding Paragraph ("Controlling Stress")</strong>
              <button class="toggle-ans-btn" type="button">Show Two Sample Conclusions (Method A &amp; Method B)</button>
            </div>
            <p><strong>Given Intro:</strong> <em>"The busy schedules that most adults face every day have created a growing health problem in the modern world. Stress affects almost everyone, from the highly pressured executive to the busy homemaker or student. It can cause a variety of physical disorders ranging from headaches to stomach ulcers and even alcoholism. Stress, like the common cold, is a problem that cannot be cured; however, it can be controlled. A person can learn to control stress in three ways."</em><br />
            <strong>Given Body Topic Sentences:</strong> A. Set realistic goals. &bull; B. Take up a hobby. &bull; C. Exercise regularly.</p>
            <div class="answer-panel" hidden>
              <p><strong>Sample 1 (Summarizing Subtopics + Final Recommendation):</strong><br />
              <em>"<strong>In conclusion,</strong> stress is an unavoidable part of modern life, but it does not have to damage your health. By setting realistic goals to avoid overwhelming deadlines, taking up an enjoyable hobby to relax the mind, and exercising regularly to release physical tension, anyone can keep stress under control. Making these three habits part of your weekly routine is a simple yet powerful investment in long-term well-being."</em></p>
              <p><strong>Sample 2 (Paraphrasing Thesis + Final Prediction):</strong><br />
              <em>"<strong>To summarize,</strong> although busy daily schedules prevent people from eliminating stress altogether, individuals have practical ways to manage its harmful effects. Whether one is a busy student or a pressured executive, adopting balanced daily habits restores both physical health and mental peace. Ultimately, those who take active steps to control stress today will enjoy healthier and more productive lives in the future."</em></p>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> فقرة الخاتمة هي اخر فقرة في المقال وليها تلات وظايف اساسيين اول حاجة تدي اشارة للقارئ انك خلاص بتختم باستخدام رابط زي In conclusion او To summarize تاني حاجة تفكر القارئ بالنقط الاساسية يا اما تلخص الافكار الفرعية بتاعة البودي يا اما تعيد صياغة ال thesis بكلمات جديدة تالت حاجة تسيب للقارئ فكرة اخيرة يخرج بيها من المقال زي نصيحة او توقع وفي تدريب التحكم في الضغط العصبي بنجمع التلات طرق بتوع الجسم تحديد اهداف واقعية وممارسة هواية والرياضة ونقفل بيهم الخاتمة</div>
        `
      }
    ]
  },
  {
    id: "lec-4",
    shortTitle: "Lecture 4",
    subtitle: "Cause/Effect Essay & Block Organization",
    file: "Files/Lecture-4-.pdf",
    pages: 8,
    kicker: "Essay Writing II • Lecture 4",
    title: "Cause/Effect Essays & Block Organization",
    toc: [
      "01. What Is a Cause/Effect Essay?",
      "02. Analyzing Prompts",
      "03. Two Organizational Patterns",
      "04. Block Organization Deep Dive + Model",
      "05. Practice Guide: 'Shyness'"
    ],
    sections: [
      {
        heading: "1. What Is a Cause/Effect Essay? (Slides 3–4)",
        html: `
          <p>In everyday academic writing, you are often asked to explain <em>why</em> something happens or <em>what results</em> from it. A <strong>Cause/Effect essay</strong> explores relationships between events:</p>
          <ul>
            <li><strong>Causes = Reasons:</strong> Why something happened (looking backward at the roots/triggers).</li>
            <li><strong>Effects = Results:</strong> What happened as a consequence (looking forward at the outcomes/impacts).</li>
          </ul>
          <p>Depending on the essay prompt, you may write about:</p>
          <ol>
            <li><strong>Only Causes</strong> — e.g., <em>Why do university students procrastinate?</em></li>
            <li><strong>Only Effects</strong> — e.g., <em>What are the effects of procrastination on grades and mental health?</em></li>
            <li><strong>Both Causes and Effects</strong> — e.g., <em>What causes procrastination, and what effects does it have?</em></li>
          </ol>

          <div class="callout">
            <strong>Dissecting the 3 Possible Prompts on Slide 4:</strong>
            <ul>
              <li><strong>Prompt 1:</strong> <em>"Explain the decline in reading ability among schoolchildren."</em><br />
              &rarr; Asking for <strong>Causes</strong> (Why has reading ability declined? E.g., excessive screen time, fewer print books at home, reduced library hours).</li>
              <li><strong>Prompt 2:</strong> <em>"Discuss the effects of global warming on the environment."</em><br />
              &rarr; Asking for <strong>Effects</strong> (What results from global warming? E.g., melting glaciers, rising sea levels, extreme weather).</li>
              <li><strong>Prompt 3:</strong> <em>"Discuss the causes of the U.S. Civil War."</em><br />
              &rarr; Asking for <strong>Causes</strong> (What triggered the war? E.g., slavery disputes, economic differences between North and South, states' rights conflicts).</li>
            </ul>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> المحاضرة الرابعة بتبدأ معانا نوع جديد ومهم جدا في الامتحان وهو مقال السبب والنتيجة Cause and Effect الفكرة ببساطة ان المقال يا اما بيتكلم عن اسباب حاجة معينة يعني ليه حصلت يا اما بيتكلم عن نتايجها يعني ايه اللي ترتب عليها يا اما بيتكلم عن الاسباب والنتايج مع بعض حسب السؤال اللي جالك لو سالك اشرح سبب تراجع القراءة عند الاطفال يبقى عايز اسباب ولو سالك عن تاثيرات الاحتباس الحراري يبقى عايز نتايج</div>
        `
      },
      {
        heading: "2. Two Ways to Organize Cause/Effect Order (Slide 5)",
        html: `
          <p>There are <strong>two organizational patterns</strong> for a Cause/Effect essay:</p>
          <div class="grid-2">
            <div class="mini-card">
              <h4>1. Block Organization (Lecture 4)</h4>
              <p>Groups <strong>all causes together in one block</strong> and <strong>all effects together in another block</strong>. Best when you have several independent reasons and several distinct outcomes.</p>
            </div>
            <div class="mini-card">
              <h4>2. Chain Organization (Lecture 5)</h4>
              <p>Connects events one after another like links in a chain (A &rarr; B &rarr; C &rarr; D). Best when one event directly triggers the next in a sequence.</p>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> عندنا طريقتين بس نرتب بيهم مقال السبب والنتيجة اول طريقة اسمها Block Organization ودي اللي بنشرحها في المحاضرة الرابعة والتانية اسمها Chain Organization ودي هناخدها في المحاضرة الخامسة</div>
        `
      },
      {
        heading: "3. Block Organization Explained Step-by-Step (Slide 6)",
        html: `
          <p>In <strong>Block Organization</strong>, you organize your body paragraphs into clean, separate blocks:</p>
          <div class="chain-flow">
            <span class="chain-node"><strong>Introduction</strong><br /><small>Hook + Background + Thesis</small></span>
            <span class="chain-arrow">&rarr;</span>
            <span class="chain-node"><strong>Causes Block</strong><br /><small>Cause 1, Cause 2...</small></span>
            <span class="chain-arrow">&rarr;</span>
            <span class="chain-node"><strong>Transition</strong><br /><small>Sentence or short paragraph</small></span>
            <span class="chain-arrow">&rarr;</span>
            <span class="chain-node"><strong>Effects Block</strong><br /><small>Effect 1, Effect 2...</small></span>
            <span class="chain-arrow">&rarr;</span>
            <span class="chain-node"><strong>Conclusion</strong><br /><small>Summary + Final thought</small></span>
          </div>
          <ul>
            <li><strong>Rule 1 (Causes Block):</strong> Discuss all the causes as one block—in 1, 2, 3, or more paragraphs depending on how many causes you have.</li>
            <li><strong>Rule 2 (Effects Block):</strong> Discuss all the effects together as a second block. You can place <strong>causes first</strong> OR <strong>effects first</strong>, depending on which flow feels more natural.</li>
            <li><strong>Rule 3 (Transition Bridge):</strong> When covering both causes and effects, place a <strong>transition sentence or transition paragraph</strong> between the two blocks so the reader clearly sees the shift from "reasons" to "results."<br />
            <em>Example transition sentence:</em> "While these factors explain why air pollution continues to rise, the resulting health and economic consequences are equally alarming."</li>
            <li><strong>Rule 4 (Single-Focus Essays):</strong> Of course, you can also discuss <strong>only causes</strong> (e.g., Intro &rarr; Cause 1 &rarr; Cause 2 &rarr; Cause 3 &rarr; Conclusion) or <strong>only effects</strong> (Intro &rarr; Effect 1 &rarr; Effect 2 &rarr; Effect 3 &rarr; Conclusion).</li>
          </ul>
          <div class="example-box">
            <strong class="ex-label">Complete Worked Example (Block Outline — Urban Traffic Congestion):</strong><br />
            &bull; <strong>Intro Thesis:</strong> <em>"Rapid population growth and inadequate public transport have caused severe traffic congestion in major cities, resulting in wasted time and rising air pollution."</em><br />
            &bull; <strong>Body 1 (Cause 1):</strong> Rapid urban population growth.<br />
            &bull; <strong>Body 2 (Cause 2):</strong> Inadequate and unreliable public transportation.<br />
            &bull; <strong>Transition Sentence:</strong> <em>"Beyond simply crowding the roads, these root causes trigger serious daily consequences for commuters and the environment."</em><br />
            &bull; <strong>Body 3 (Effect 1):</strong> Hours of lost productivity and commuter stress.<br />
            &bull; <strong>Body 4 (Effect 2):</strong> Higher fuel consumption and toxic air pollution.<br />
            &bull; <strong>Conclusion:</strong> Paraphrase thesis + call for better metro/bus investment.
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> نظام ال Block Organization معناه انك بتلم كل الاسباب مع بعض في بلوك لوحده فقرة او اتنين او تلاتة حسب عدد الاسباب وبعدها بتحط جملة او فقرة ربط صغيرة تنقلك من الاسباب للنتايج وبعدين بتلم كل النتايج مع بعض في بلوك لوحده وممكن عادي تبدأ بالاسباب وبعدين النتايج او العكس ولو السؤال طالب اسباب بس بتكتب بلوك الاسباب بس ولو طالب نتايج بس بتكتب بلوك النتايج بس</div>
        `
      },
      {
        heading: "4. Practice Activity: Read & Analyze 'Shyness' (Slide 7)",
        html: `
          <div class="callout tip">
            <strong>Checklist for Analyzing the Essay "Shyness":</strong>
            <ol>
              <li>Read the introduction and underline the <strong>thesis statement</strong>—does it announce causes, effects, or both?</li>
              <li>Draw brackets around the <strong>Causes Block</strong> (how many paragraphs/causes are listed, e.g., genetics, childhood environment, cultural expectations?).</li>
              <li>Find the <strong>transition sentence or paragraph</strong> where the essay switches from causes to effects.</li>
              <li>Draw brackets around the <strong>Effects Block</strong> (what social, academic, or career effects does shyness cause?).</li>
              <li>Circle all <strong>cause/effect signal words</strong> (such as <em>because</em>, <em>due to</em>, <em>as a result</em>, <em>consequently</em>).</li>
            </ol>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> تدريب المحاضرة الرابعة بيطلب منك تقرا مقال الخجل اللي هو Shyness وتحلله بنفسك يعني تطلع جملة ال thesis وتحدد فين بلوك الاسباب وفين جملة النقلة وفين بلوك النتايج وتعلم على روابط السبب والنتيجة</div>
        `
      }
    ]
  },
  {
    id: "lec-5",
    shortTitle: "Lecture 5",
    subtitle: "Chain Organization, Signal Words & Exercises",
    file: "Files/Lecture-5.pdf",
    pages: 26,
    kicker: "Essay Writing II • Lecture 5",
    title: "Chain Organization, Cause/Effect Signal Words & Complete Grammar Practice",
    toc: [
      "01. Proofreading Exercise (Smartphones)",
      "02. Chain Organization & 4-Step Guide",
      "03. Complete Cause/Effect Signal Words",
      "04. 8-Question Quiz Solved",
      "05. Sentence Rewriting Solved",
      "06. Assignment 5 ('Lack of Sleep') Solved"
    ],
    sections: [
      {
        heading: "1. Warm-Up Proofreading: Smartphones & Sleep (Slide 3)",
        html: `
          <div class="practice-box">
            <div class="practice-header">
              <strong>Slide 3 Proofreading — Find &amp; Fix Every Mistake</strong>
              <button class="toggle-ans-btn" type="button">Show Corrected Paragraph &amp; Every Rule</button>
            </div>
            <p><em>Original Paragraph:</em> "Many teenagers <strong>suffers</strong> from chronic sleep deprivation because of their excessive use of smartphones before bed. <strong>Thanks to</strong> the bright blue light emitted by screens, the body struggles to produce melatonin, a hormone necessary for sleep. Consequently, many adolescents <strong>stays</strong> up late scrolling through feeds, which leads to poor academic performance the next day. Furthermore, checking notifications constantly <strong>create</strong> a state of mental alertness that prevents deep relaxation. <strong>Similar to</strong>, the constant noise of incoming messages can wake them up throughout the night. Therefore, technology directly <strong>affects on</strong> a student's ability to get a good night's rest."</p>
            <div class="answer-panel" hidden>
              <ol>
                <li><code>Many teenagers suffers</code> &rarr; <strong>Many teenagers suffer</strong> (plural subject <em>teenagers</em> takes base verb without <code>-s</code>).</li>
                <li><code>Thanks to the bright blue light</code> &rarr; <strong>Due to / Because of the bright blue light</strong> (<em>Thanks to</em> is used for <strong>positive/grateful</strong> results like <em>"Thanks to her hard work, she passed"</em>, NOT negative problems like struggling to sleep!).</li>
                <li><code>many adolescents stays</code> &rarr; <strong>many adolescents stay</strong> (plural subject <em>adolescents</em> takes <em>stay</em>).</li>
                <li><code>checking notifications constantly create</code> &rarr; <strong>creates</strong> (the subject is the singular gerund phrase <em>"checking notifications"</em>, not <em>notifications</em>!).</li>
                <li><code>Similar to,</code> &rarr; <strong>Similarly,</strong> (<em>similar to</em> is a preposition that must be followed by a noun, e.g., <em>"Similar to TV, smartphones..."</em>; at the start of a sentence before a comma, you must use the adverb <strong>Similarly,</strong>).</li>
                <li><code>affects on a student's ability</code> &rarr; <strong>affects a student's ability</strong> (<em>affect</em> is a verb and NEVER takes <em>on</em>; only the noun phrase <em>"has an effect on"</em> uses <em>on</em>).</li>
              </ol>
              <p><strong>Fully Corrected Text:</strong> <em>"Many teenagers <strong>suffer</strong> from chronic sleep deprivation because of their excessive use of smartphones before bed. <strong>Due to</strong> the bright blue light emitted by screens, the body struggles to produce melatonin, a hormone necessary for sleep. Consequently, many adolescents <strong>stay</strong> up late scrolling through feeds, which leads to poor academic performance the next day. Furthermore, checking notifications constantly <strong>creates</strong> a state of mental alertness that prevents deep relaxation. <strong>Similarly,</strong> the constant noise of incoming messages can wake them up throughout the night. Therefore, technology directly <strong>affects</strong> a student's ability to get a good night's rest."</em></p>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> في بداية المحاضرة الخامسة عندنا تدريب تصحيح اخطاء على فقرة الموبايلات وقلة النوم فيها اخطاء جرامر وروابط لازم تاخد بالك منها جدا في الامتحان كلمة teenagers جمع يبقى الفعل suffer من غير s وكلمة adolescents برضه جمع يبقى stay من غير s وكلمة Thanks to بتيجي للحاجات الحلوة بس عشان معناها بفضل انما ضوء الشاشة بيمنع النوم فدي حاجة وحشة يبقى نستخدم Due to او Because of وكمان checking الفاعل هنا مفرد يبقى creates وفي الاخر affect فعل مباشر مبيجيش معاه حرف الجر on</div>
        `
      },
      {
        heading: "2. Chain Organization: The Domino Chain Reaction (Slides 4–9)",
        html: `
          <p>In <strong>Chain Organization</strong>, causes and effects are not separated into two blocks—instead, they are linked together like <strong>dominoes</strong> or links in a chain: Event 1 causes Event 2, Event 2 becomes the cause of Event 3, and Event 3 causes a Final Effect.</p>
          <ul>
            <li><strong>Cause:</strong> Why something happens.</li>
            <li><strong>Effect:</strong> What happens as a result.</li>
            <li><strong>Chain Reaction:</strong> A series of connected causes and effects (<code>Intro &rarr; [Cause 1 &amp; Effect of Cause 1] &rarr; [Cause 2 &amp; Effect of Cause 2] &rarr; [Cause 3 &amp; Effect of Cause 3] &rarr; Conclusion</code>).</li>
          </ul>

          <div class="callout">
            <strong>Slide 6 Visual Chain Example:</strong>
            <div class="chain-flow">
              <span class="chain-node"><strong>Cause 1:</strong> I stayed up late.</span>
              <span class="chain-arrow">&rarr;</span>
              <span class="chain-node"><strong>Effect 1 / Cause 2:</strong> I did not get enough sleep.</span>
              <span class="chain-arrow">&rarr;</span>
              <span class="chain-node"><strong>Effect 2 / Cause 3:</strong> I felt tired in the morning.</span>
              <span class="chain-arrow">&rarr;</span>
              <span class="chain-node"><strong>Final Effect:</strong> I could not concentrate in class.</span>
            </div>
          </div>

          <p><strong>4 Steps to Write a Cause-and-Effect Chain Reaction (Slides 8–9):</strong></p>
          <ol>
            <li><strong>Choose a topic:</strong> E.g., spending too much time on social media.</li>
            <li><strong>Identify the first cause:</strong> E.g., students spend many hours on social media.</li>
            <li><strong>Connect the events:</strong> Trace each domino step: spend too much time on social media &rarr; spend less time studying &rarr; may not understand lessons well &rarr; low grades &rarr; feel stressed and lose confidence.</li>
            <li><strong>Write a paragraph using linking words:</strong> Show the exact chain links using signal words!</li>
          </ol>
          <div class="example-box">
            <strong class="ex-label">Slide 9 Model Chain Paragraph:</strong><br />
            <em>"Many students <strong>spend too much time on social media</strong>. <strong>As a result,</strong> they <strong>spend less time studying</strong>. <strong>Consequently,</strong> they <strong>may not understand their lessons well</strong>. <strong>This can lead to</strong> <strong>low grades</strong>. <strong>Because of</strong> their low grades, they may <strong>feel stressed and lose confidence</strong>. <strong>Therefore,</strong> spending too much time on social media can negatively affect students' academic performance and mental well-being."</em>
          </div>
          <div class="instructor-note">
            <strong>Block vs. Chain — When to Use Which?</strong><br />
            Use <strong>Block Organization</strong> when causes do not cause each other (e.g., <em>poverty</em> and <em>poor teaching</em> are separate causes of low literacy). Use <strong>Chain Organization</strong> when each result directly triggers the next problem (e.g., <em>skipping sleep &rarr; fatigue &rarr; poor focus &rarr; failing grades</em>).
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> تاني طريقة لترتيب مقال السبب والنتيجة اسمها Chain Organization يعني نظام السلسلة او الدومينو كل حدث يوقع اللي بعده بمعنى السبب الاول يعمل نتيجة اولى والنتيجة الاولى دي نفسها تتحول وتبقى سبب تاني يعمل نتيجة تانية وهكذا لحد النتيجة النهائية زي المثال اللي في السلايد سهرت بالليل فما نمتش كويس فصحيت تعبان فمعرفتش اركز في الكلاس وعشان تكتبها صح بتمشي على اربع خطوات تختار الموضوع وتحدد اول سبب وتربط الاحداث ببعضها وتستخدم كلمات ربط زي As a result و Consequently</div>
        `
      },
      {
        heading: "3. Complete Reference: Cause & Effect Signal Words (Slides 14–19, 22)",
        html: `
          <p>The single biggest grammar mistake in Cause/Effect essays is mixing up <strong>Noun-Phrase connectors</strong> with <strong>Clause connectors</strong>. Remember this golden rule: a <strong>Clause</strong> has a <em>Subject + Verb</em> (e.g., <em>"it was raining"</em>), whereas a <strong>Noun Phrase</strong> has <em>NO main verb</em> (e.g., <em>"the heavy rain"</em>).</p>

          <table>
            <thead>
              <tr><th>Category</th><th>Signal Words</th><th>Exact Grammar &amp; Punctuation Rule</th><th>Example from Slides</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>A. Cause + Noun Phrase</strong><br /><em>(Slides 14, 18, 19)</em></td>
                <td><code>due to</code><br /><code>owing to</code><br /><code>because of</code><br /><code>thanks to</code><br /><code>as a result of</code><br /><code>as a consequence of</code></td>
                <td>Must be followed by a <strong>Noun Phrase</strong> (or gerund), NEVER a subject+verb clause. Use <code>thanks to</code> for positive outcomes.</td>
                <td>&bull; <em>The match was cancelled <strong>due to</strong> the heavy rain.</em><br />&bull; <em>The flight was delayed <strong>owing to</strong> bad weather.</em><br />&bull; <em>The event was postponed <strong>because of</strong> the low attendance.</em><br />&bull; <em><strong>Thanks to</strong> her hard work, she passed with distinction.</em><br />&bull; <em>Areas shrank <strong>as a result of / as a consequence of</strong> westward expansion.</em></td>
              </tr>
              <tr>
                <td><strong>B. Cause + Clause (Subordinators)</strong><br /><em>(Slides 17, 18, 19)</em></td>
                <td><code>because</code><br /><code>since</code><br /><code>as</code></td>
                <td>Followed by a <strong>Clause (Subject + Verb)</strong>. If placed at the start of the sentence, put a comma after the first clause. If <code>because</code> is in the middle, <strong>NEVER put a comma before <code>because</code></strong>!</td>
                <td>&bull; <em>We stayed home <strong>because</strong> it was raining.</em> (No comma!)<br />&bull; <em><strong>Since</strong> the roads were flooded<strong>,</strong> the match was cancelled.</em><br />&bull; <em>Bison were indispensable <strong>because/since/as</strong> this one animal provided nearly everything.</em></td>
              </tr>
              <tr>
                <td><strong>B2. Cause Coordinator</strong><br /><em>(Slides 17, 19)</em></td>
                <td><code>for</code></td>
                <td>Followed by a <strong>Clause</strong>. Means the exact same thing as <em>because</em>, EXCEPT you <strong>MUST put a comma in front of <code>for</code></strong>.</td>
                <td>&bull; <em>We decided to leave<strong>, for</strong> it was getting late.</em><br />&bull; <em>Bison were indispensable<strong>, for</strong> this one animal provided...</em></td>
              </tr>
              <tr>
                <td><strong>C. Result + Clause (Transitions)</strong><br /><em>(Slides 15, 16, 18, 22)</em></td>
                <td><code>thus</code><br /><code>therefore</code><br /><code>as a result</code><br /><code>as a consequence</code><br /><code>consequently</code><br /><code>hence</code>*<br /><code>accordingly</code></td>
                <td>Introduce the <strong>effect/consequence</strong>. Usually preceded by a <strong>period (.)</strong> or <strong>semicolon (;)</strong> and followed by a <strong>comma (,)</strong>. *Note: <code>hence</code> can take a clause or a noun phrase.</td>
                <td>&bull; <em>The roads were flooded. <strong>Thus,</strong> the match was cancelled.</em><br />&bull; <em>He did not study. <strong>Therefore,</strong> he failed the exam.</em><br />&bull; <em>The company reduced its costs. <strong>As a result,</strong> its profits increased.</em><br />&bull; <em>She missed the deadline. <strong>Consequently,</strong> her application was rejected.</em><br />&bull; <em>The evidence was insufficient<strong>; hence,</strong> the decision was postponed.</em><br />&bull; <em>The rules have changed. <strong>Accordingly,</strong> all employees must follow...</em></td>
              </tr>
              <tr>
                <td><strong>D. Result Coordinator</strong><br /><em>(Slide 22)</em></td>
                <td><code>so</code></td>
                <td>Joins two independent clauses; put a <strong>comma before <code>so</code></strong>.</td>
                <td>&bull; <em>Native Americans began trading skins for guns<strong>, so</strong> they began killing bison in larger numbers.</em></td>
              </tr>
              <tr>
                <td><strong>E. Cause &amp; Effect Verbs / Nouns / Participles</strong><br /><em>(Slides 19, 22)</em></td>
                <td><strong>Cause:</strong> <code>to result from</code>, <code>to be the result of</code>, <code>the effect of</code>, <code>the consequence of</code><br /><strong>Effect:</strong> <code>to result in</code>, <code>to cause</code>, <code>to have an effect on</code>, <code>to affect</code>, <code>the cause of</code>, <code>the reason for</code>, <code>thereby + -ing</code></td>
                <td><strong>Watch out:</strong> <code>result from</code> introduces a <em>cause</em>; <code>result in</code> introduces an <em>effect</em>! <code>thereby</code> is most frequently used in front of <strong><code>-ing</code> phrases</strong>. Also watch <code>as a result</code> (+ full clause = effect) vs. <code>as a result of</code> (+ noun phrase = cause)!</td>
                <td>&bull; <em>Near extinction <strong>resulted from / was the result of</strong> overhunting.</em><br />&bull; <em>Overhunting <strong>resulted in / caused</strong> near extinction.</em><br />&bull; <em>Reduced bison <strong>had a terrible effect on / affected</strong> Native Americans.</em><br />&bull; <em>Bison were given refuge<strong>, thereby saving</strong> this species from extinction.</em></td>
              </tr>
            </tbody>
          </table>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> الجدول ده هو قلب المحاضرة الخامسة واهم حاجة في الامتحان كله بتاع ال Choose وال Rewrite لازم تفرق بين حاجتين رابط يجي بعده اسم يعني noun phrase من غير فعل ورابط يجي بعده جملة كاملة يعني فاعل وفعل الروابط اللي بتاخد اسم بس هي due to و owing to و because of و thanks to و as a result of اما الروابط اللي بتاخد جملة كاملة هي because و since و as و for وخلي بالك من فرق مهم اوي بين because و for الاتنين معناهم عشان بس for لازم يتحط قبلها فاصلة اما because في نص الجملة اوعى تحط قبلها فاصلة كمان روابط النتيجة زي therefore و thus و consequently و as a result و accordingly دول بيجي قبلهم نقطة او فاصلة منقوطة وبعدهم فاصلة وراهم جملة كاملة وكلمة hence ممكن تاخد جملة او اسم وكمان خد بالك من result from للسبب و result in للنتيجة و thereby بيجي وراها فعل اخره ing</div>
        `
      },
      {
        heading: "4. 8-Question Connector Quiz — Complete Explanations (Slides 12–13)",
        html: `
          <div class="practice-box">
            <div class="practice-header">
              <strong>Choose the Correct Answer (Questions 1–8)</strong>
              <button class="toggle-ans-btn" type="button">Show Every Answer &amp; Why Distractors Fail</button>
            </div>
            <ol>
              <li>The factory failed to meet safety standards; ______, it was temporarily shut down by the authorities. (A. As a result of / B. consequently / C. Because)</li>
              <li>______ heavy traffic on the highway, our bus arrived at the conference an hour late. (A. Because / B. Due to / C. Since / D. Consequently)</li>
              <li>She practiced the piano for hours every day; ______, she won first prize in the national competition. (A. Nevertheless / B. hence / C. whereas / D. instead)</li>
              <li>The research team was forced to delay the clinical trial ______ budget cuts and lack of personnel. (A. owing to / B. as a result / C. therefore / D. thus)</li>
              <li>______ the weather forecast predicted severe thunderstorms, the outdoor graduation ceremony was moved to the indoors. (A. Because of / B. Since / C. Due to / D. As a result)</li>
              <li>The region experienced an unprecedented drought last summer; ______, crop yields dropped by nearly forty percent. (A. because / B. thus / C. due to / D. although)</li>
              <li>______ his exceptional performance during the internship, he was offered a full-time position immediately after graduation. (A. Because / B. Thanks to / C. Since / D. Consequently)</li>
              <li>The bridge was closed for emergency repairs; ______, commuters had to take a twenty-minute detour. (A. furthermore / B. accordingly / C. in contrast / D. nonetheless)</li>
            </ol>
            <div class="answer-panel" hidden>
              <ol>
                <li><strong>B) consequently</strong> — We have a semicolon before and a comma after, introducing a result clause. <em>As a result of</em> needs a noun phrase; <em>Because</em> is a subordinator and cannot sit between <code>;</code> and <code>,</code>.</li>
                <li><strong>B) Due to</strong> — Look at what follows the blank: <em>"heavy traffic on the highway"</em> has NO verb, so it is a noun phrase! <em>Because</em> and <em>Since</em> require a verb clause; <em>Consequently</em> introduces a result, not a cause.</li>
                <li><strong>B) hence</strong> — Winning first prize is the logical result of practicing hours every day. <em>Nevertheless</em>, <em>whereas</em>, and <em>instead</em> all express contrast.</li>
                <li><strong>A) owing to</strong> — Followed by the noun phrase <em>"budget cuts and lack of personnel"</em>. <em>As a result / therefore / thus</em> all introduce results with clauses, not causes with noun phrases.</li>
                <li><strong>B) Since</strong> — Followed by a full subject+verb clause (<em>the weather forecast predicted...</em>). <em>Because of</em> and <em>Due to</em> require noun phrases; <em>As a result</em> introduces an effect, not the cause.</li>
                <li><strong>B) thus</strong> — Sits between <code>;</code> and <code>,</code> to introduce the result (dropping crop yields). <em>Because / due to</em> express cause; <em>although</em> expresses contrast.</li>
                <li><strong>B) Thanks to</strong> — Followed by a noun phrase (<em>his exceptional performance...</em>) and introduces a positive, rewarding outcome! <em>Because / Since</em> need a clause; <em>Consequently</em> introduces a result.</li>
                <li><strong>B) accordingly</strong> — Taking a detour is the logical consequence of closing the bridge. <em>Furthermore</em> = addition; <em>in contrast / nonetheless</em> = contrast.</li>
              </ol>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> التمان اسئلة دول في السلايد بيختبروا بالظبط هل انت حافظ القاعدة ولا لا كل ما تلاقي بعد النقط اسم من غير فعل زي heavy traffic او budget cuts او his exceptional performance يبقى تختار فورا due to او owing to او thanks to اما لو لقيت جملة كاملة فيها فاعل وفعل وفي نصها فاصلة منقوطة وبعدها فاصلة زي الجمل 1 و3 و6 و8 يبقى تختار روابط النتيجة زي consequently و hence و thus و accordingly</div>
        `
      },
      {
        heading: "5. Sentence Rewriting & Gap-Fill Practice Solved (Slides 20–21, 23–24)",
        html: `
          <div class="practice-box">
            <div class="practice-header">
              <strong>All 16 Practice Items Solved (Slides 20, 21, 23, 24)</strong>
              <button class="toggle-ans-btn" type="button">Show All Rewritten Sentences</button>
            </div>
            <p>Includes converting between noun-phrase connectors and clause connectors (Slides 20–21), filling in effect connectors (Slide 23), and combining sentence pairs (Slide 24).</p>
            <div class="answer-panel" hidden>
              <p><strong>Slide 20 (Use clause connectors):</strong></p>
              <ol>
                <li><em>The computer is a learning tool <strong>since it helps</strong> children to master math and language skills.</em> (Lowercase <em>it</em>; full clause after <em>since</em>.)</li>
                <li><em><strong>Because computers have</strong> the ability to keep records of sales and inventory, many big department stores rely on them.</em> (Turned the noun phrase <em>"the ability of computers"</em> into a Subject+Verb clause: <em>computers have...</em>!)</li>
                <li><em>A medical computer system is an aid to physicians <strong>because it can interpret</strong> data from a patient's history and provide a diagnosis.</em></li>
              </ol>
              <p><strong>Slide 21 (Rewrite with the given word):</strong></p>
              <ol>
                <li><em>War, famine, and ethnic violence have caused a flood of refugees in the past 50 years.</em> &rarr; <em>War, famine, and ethnic violence have occurred in the past 50 years<strong>; as a result,</strong> there has been a flood of refugees.</em> (Or: <em>War, famine, and ethnic violence have disrupted many countries; <strong>as a result,</strong> they have caused a flood of refugees in the past 50 years.</em>)</li>
                <li><em>Hollywood movies are known for their special effects <strong>due to</strong> U.S. audiences' demand for them.</em> (Converted clause into noun phrase!)</li>
                <li><em>European audiences seem to prefer movies that explore psychological or philosophical issues<strong>; consequently,</strong> European movies are generally quieter and more thought-provoking.</em></li>
              </ol>
              <p><strong>Slide 23 (Electric Cars — Fill in Effect Signals):</strong></p>
              <ol>
                <li><em>...internal combustion engines<strong>; therefore,</strong></em> (or <em><strong>, so</strong></em> / <em><strong>; thus,</strong></em>) <em>some improvements must be made...</em></li>
                <li><em>...economical, and nonpolluting<strong>; consequently,</strong></em> (or <em><strong>; as a result,</strong></em> / <em><strong>, so</strong></em>) <em>the government is spending...</em></li>
                <li><em>...electricity for power<strong>; hence,</strong></em> (or <em><strong>; therefore,</strong></em> / <em><strong>, so</strong></em>) <em>they cost less to operate...</em></li>
                <li><em>The cost of gasoline is rising<strong>, so</strong></em> (or <em><strong>; as a result,</strong></em>) <em>some automobile manufacturers have begun...</em></li>
                <li><em>His patient diplomacy <strong>resulted in</strong></em> (or <em><strong>led to</strong></em> / <em><strong>caused</strong></em>) <em>the successful negotiation of a peace treaty.</em> (Notice a verb is required here!)</li>
              </ol>
              <p><strong>Slide 24 (Writing Practice — Combine Pairs):</strong></p>
              <ol>
                <li><em><strong>Since</strong> some breeds of dogs have a stronger desire to perform a service than other breeds<strong>,</strong> they are more suitable as search-and-rescue animals.</em></li>
                <li><em>Seals and other aquatic mammals can see when they are hunting for food in the dark ocean depths at night <strong>thanks to</strong> their very large eyes.</em></li>
                <li><em>My company began offering employees flexible working hours<strong>; hence,</strong> productivity has increased.</em></li>
                <li><em>Drought happens<strong>; as a result,</strong> thousands of people in other parts of the world suffer starvation.</em> (Notice: put the cause first so <em>as a result</em> introduces the effect!)</li>
                <li><em>Many families break up <strong>because of</strong> a lack of money / not having enough money.</em></li>
              </ol>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> تدريبات ال Rewrite في السلايدات دي مهمة جدا عشان بتيجي بالنص في الامتحان لما يطلب منك تحول من due to الى because يبقى لازم تحول الاسم لجملة كاملة فيها فاعل وفعل ولما يطلب العكس يعني من because الى due to يبقى تشيل الفاعل والفعل وتحط مكانهم اسم مناسب ولو طلب منك تربط بجملة النتيجة زي As a result او Consequently بتحط السبب الاول وبعده فاصلة منقوطة ثم رابط النتيجة وبعده فاصلة ثم النتيجة</div>
        `
      },
      {
        heading: "6. Assignment 5: Proofreading 'Lack of Sleep' (Slide 25)",
        html: `
          <div class="practice-box">
            <div class="practice-header">
              <strong>Assignment 5 — Every Single Error Explained + Clean Final Paragraph</strong>
              <button class="toggle-ans-btn" type="button">Show All 13 Fixes &amp; Clean Paragraph</button>
            </div>
            <p><em>Original Paragraph:</em> "Lack of sleep have several negative effects on students' academic performance. When students does not get enough sleep, they often feels tired and find it difficult to concentrate in class. As a result of they cannot focus well, they may forget important information and make more mistakes in exams. Moreover, lack of sleep can also affects their mood, which make them feel stressed and anxious. Because students are tired, so they may become less motivated to study and complete their assignments. Another effect is that sleeping late regularly lead to health problems because the body do not have enough time to rest. Consequently, students who sleeps for only a few hours each night is more likely to perform poorly at university. Therefore, getting enough sleep are essential because it help students to improve their concentration and achieve better academic results."</p>
            <div class="answer-panel" hidden>
              <ol>
                <li><code>Lack of sleep have</code> &rarr; <strong>has</strong> (singular head noun <em>Lack</em>).</li>
                <li><code>students does not</code> &rarr; <strong>do not</strong> (plural <em>students</em>).</li>
                <li><code>they often feels</code> &rarr; <strong>feel</strong> (plural <em>they</em>).</li>
                <li><code>As a result of they cannot focus well</code> &rarr; <strong>Because they cannot focus well</strong> (or <em>As a result of not being able to focus well</em> — never put a full clause after <em>of</em>!).</li>
                <li><code>can also affects</code> &rarr; <strong>affect</strong> (modal verb <em>can</em> always takes base infinitive).</li>
                <li><code>which make them</code> &rarr; <strong>makes</strong> (refers to the whole singular idea).</li>
                <li><code>Because students are tired, so they</code> &rarr; <strong>Because students are tired, they...</strong> (NEVER use <em>Because</em> and <em>so</em> for the same cause-effect pair!).</li>
                <li><code>sleeping late regularly lead</code> &rarr; <strong>leads</strong> (gerund subject <em>sleeping</em> is singular).</li>
                <li><code>the body do not</code> &rarr; <strong>does not</strong> (singular <em>the body</em>).</li>
                <li><code>students who sleeps</code> &rarr; <strong>sleep</strong> (<em>who</em> refers to plural <em>students</em>).</li>
                <li><code>students... is more likely</code> &rarr; <strong>are more likely</strong>.</li>
                <li><code>getting enough sleep are</code> &rarr; <strong>is</strong> (gerund subject <em>getting</em> is singular).</li>
                <li><code>it help students</code> &rarr; <strong>helps</strong> (singular <em>it</em>).</li>
              </ol>
              <p><strong>Clean Final Paragraph:</strong><br />
              <em>"Lack of sleep <strong>has</strong> several negative effects on students' academic performance. When students <strong>do not</strong> get enough sleep, they often <strong>feel</strong> tired and find it difficult to concentrate in class. <strong>Because</strong> they cannot focus well, they may forget important information and make more mistakes in exams. Moreover, lack of sleep can also <strong>affect</strong> their mood, which <strong>makes</strong> them feel stressed and anxious. Because students are tired, they may become less motivated to study and complete their assignments. Another effect is that sleeping late regularly <strong>leads</strong> to health problems because the body <strong>does not</strong> have enough time to rest. Consequently, students who <strong>sleep</strong> for only a few hours each night <strong>are</strong> more likely to perform poorly at university. Therefore, getting enough sleep <strong>is</strong> essential because it <strong>helps</strong> students to improve their concentration and achieve better academic results."</em></p>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> ده Assignment 5 اللي هو تدريب تصحيح اخطاء قلة النوم ومليان افخاخ كلاسيكية اول فخ ان Lack مفرد فياخد has والفخ التاني ان As a result of مينفعش يجي وراها جملة كاملة they cannot فلازم تتصلح ل Because والفخ التالت ان الجملة جمعت Because مع so في نفس الجملة وده غلط فادح في الانجليزي مينفعش تحط رابط سبب ورابط نتيجة سوا لنفس الفكرة شيل so واخر فخ ان الجيراند زي sleeping و getting لما يبدأ بيه الكلام بيبقى مفرد وياخد الفعل ب s زي leads و is</div>
        `
      }
    ]
  },
  {
    id: "lec-6",
    shortTitle: "Lecture 6",
    subtitle: "Compare/Contrast Overview & Venn Diagram Brainstorm",
    file: "Files/Lecture-6.pdf",
    pages: 10,
    kicker: "Essay Writing II • Lecture 6",
    title: "Cause/Effect Review & Introduction to Compare/Contrast Essays",
    toc: [
      "01. Cause/Effect Review",
      "02. What Is a Compare/Contrast Essay?",
      "03. Choosing Good Subjects & Examples",
      "04. Brainstorming with a Venn Diagram"
    ],
    sections: [
      {
        heading: "1. Review of Cause/Effect Practice & Assignment 5 (Slides 3–5)",
        html: `
          <p>Lecture 6 begins by reviewing the Cause/Effect rewriting exercises and Assignment 5 (<em>Lack of sleep</em>) from Lecture 5. Notice one subtle improvement on Slide 3, Question 1: <em>"For being a learning tool, computer helps children to master math and language skills. (since)"</em> — this highlights why <code>since</code> requires a full subject + verb clause (<em>"The computer is a learning tool since it helps children..."</em>) rather than a prepositional <em>-ing</em> phrase.</p>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> اول جزء في المحاضرة السادسة بيراجع بسرعة تدريبات ال Cause and Effect و Assignment 5 من المحاضرة الخامسة وبياكد على ان كلمة since بيجي بعدها جملة كاملة فاعل وفعل مش حرف جر و ing</div>
        `
      },
      {
        heading: "2. Overview of Comparison/Contrast Essays (Slides 6, 8–9)",
        html: `
          <p>After Cause/Effect essays, the course moves to the second major essay genre: <strong>Compare and Contrast Essays</strong>.</p>
          <ul>
            <li><strong>Comparing</strong> = Examining <strong>similarities</strong> (what two or more subjects share).</li>
            <li><strong>Contrasting</strong> = Examining <strong>differences</strong> (how two or more subjects are unlike each other).</li>
          </ul>
          <div class="callout tip">
            <strong>The Deeper Purpose (Slide 8):</strong> A Compare/Contrast essay does NOT just state random, obvious facts (like "both cars have wheels"). It explores meaningful similarities and differences between two or more subjects <strong>to reveal a deeper insight</strong>—helping the reader understand both subjects better, spot unexpected connections, or make an informed decision between two choices.
          </div>

          <p><strong>Sample Compare/Contrast Topics from Slide 9 (and What You Might Compare):</strong></p>
          <ul>
            <li><strong>Methods for promoting a new business, product, or service</strong> (e.g., social media ads vs. traditional billboards on cost, reach, and targeting).</li>
            <li><strong>Online learning and classroom learning</strong> (flexibility, interaction, cost, self-discipline).</li>
            <li><strong>City life and country life</strong> (job opportunities, noise/pace, cost of living, community ties).</li>
            <li><strong>Two jobs</strong> (salary, benefits, commute, work culture, promotion path).</li>
            <li><strong>Two countries or cultures</strong> (family values, work ethic, food culture, traditions).</li>
          </ul>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> من اول هنا بنخش في النوع التاني من المقالات اللي هيجي في الامتحان وهو مقال المقارنة والتباين Compare and Contrast كلمة Compare معناها بتدور على اوجه التشابه وكلمة Contrast معناها بتدور على اوجه الاختلاف بس الهدف مش انك ترص معلومات وخلاص الهدف انك توصل القارئ لفهم اعمق او تساعده ياخد قرار زي تقارن بين التعلم الاونلاين والحضوري او الحياة في المدينة والريف او وظيفتين او ثقافتين</div>
        `
      },
      {
        heading: "3. Pre-Writing: Brainstorming with a Venn Diagram (Slide 7)",
        html: `
          <p>Before writing a single paragraph of a Compare/Contrast essay, draw a <strong>Venn Diagram</strong>—two overlapping circles representing Topic 1 and Topic 2. Slide 7 gives specific instructions for what goes into each part:</p>
          <div class="grid-2">
            <div class="mini-card">
              <h4>Outer Circles: Topic 1 &amp; Topic 2 (Differences)</h4>
              <ul>
                <li>Look for <strong>contextually specific details</strong> unique to that topic.</li>
                <li>Look at both <strong>small details</strong> (concrete examples) and <strong>larger themes</strong> (big-picture ideas).</li>
                <li>Use <strong>good sources</strong> to find and support your points accurately.</li>
              </ul>
            </div>
            <div class="mini-card">
              <h4>Center Overlap: Similarities</h4>
              <ul>
                <li>Highlight <strong>likenesses with a big impact</strong>—meaningful similarities that actually matter to your thesis.</li>
                <li>Be sure you can <strong>demonstrate your points</strong> with clear evidence or examples.</li>
              </ul>
            </div>
          </div>
          <div class="example-box">
            <strong class="ex-label">Worked Mini Venn Diagram (City Life vs. Country Life):</strong><br />
            &bull; <strong>City Life only:</strong> Public transit &amp; skyscrapers, diverse career markets, high rent, fast pace &amp; noise.<br />
            &bull; <strong>Center Overlap (Similarities):</strong> Need for community, access to internet/education, rising living costs, daily family routines.<br />
            &bull; <strong>Country Life only:</strong> Open green spaces &amp; quiet nights, agriculture/remote work, lower housing costs, longer travel to specialized hospitals.
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> قبل ما تكتب مقال المقارنة لازم تعمل عصف ذهني برسمة Venn Diagram ودي عبارة عن دايرتين متداخلتين الدايرة الشمال للموضوع الاول وبتحط فيها اختلافاته وتفاصيله الدقيقة والدايرة اليمين للموضوع التاني واختلافاته والمنطقة المشتركة في النص بتحط فيها الحاجات المهمة اللي الاتنين متشابهين فيها وتقدر تثبتها بامثلة</div>
        `
      }
    ]
  },
  {
    id: "lec-8",
    shortTitle: "Lecture 8",
    subtitle: "Block Pattern, Online vs Classroom & Japan vs US",
    file: "Files/Lecture-8.pdf",
    pages: 19,
    kicker: "Essay Writing II • Lecture 8",
    title: "Compare/Contrast Essays: Block Organizational Pattern & Model Analyses",
    toc: [
      "01. Review & Video Overview",
      "02. Two Organizational Forms",
      "03. Block Organizational Pattern",
      "04. Five Keys to Success",
      "05. Worked Model: Online vs. Classroom",
      "06. Japan vs. U.S. & Pair Assignment"
    ],
    sections: [
      {
        heading: "1. Recap & Forms of Compare/Contrast Essays (Slides 3–11)",
        html: `
          <p>Slides 3–9 recap Lecture 6 (Cause/Effect review, Venn diagram brainstorming, Compare/Contrast overview, and sample topics), followed by an explanatory video on Slide 10 (<em>"Compare and Contrast Essay: similarities / differences"</em>). Slide 11 then introduces the <strong>two structural forms</strong> of a Compare/Contrast essay:</p>
          <ol>
            <li><strong>A. Block Organizational Pattern</strong> (covered in Lecture 8)</li>
            <li><strong>B. Point-by-Point Pattern</strong> (covered in Lecture 9)</li>
          </ol>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> المحاضرة التامنة بتكمل مقال المقارنة والتباين وبتعرفك ان فيه طريقتين تكتب بيهم المقال يا اما نظام ال Block اللي هناخده النهاردة يا اما نظام ال Point by Point اللي هناخده في المحاضرة التاسعة</div>
        `
      },
      {
        heading: "2. A. Block Organizational Pattern Explained (Slides 12–13)",
        html: `
          <p>The <strong>Block Organizational Pattern</strong> groups <strong>all similarities into one block</strong> of paragraphs and <strong>all differences into another block</strong> of paragraphs.</p>
          <ul>
            <li><strong>Block 1 (Similarities):</strong> Discusses all shared traits or commonalities between Subject A and Subject B.</li>
            <li><strong>Linking Blocks (Transition):</strong> Frequently uses a <strong>transition sentence or transition paragraph</strong> to connect the two major blocks smoothly.</li>
            <li><strong>Block 2 (Differences):</strong> Discusses all contrasting traits between Subject A and Subject B using <strong>parallel criteria</strong> (if you mention commute and benefits, compare both subjects on those exact same criteria rather than random unrelated points).</li>
            <li><strong>Which block goes first?</strong> You can present <strong>similarities first</strong> OR <strong>differences first</strong> depending on your essay's focus. <em>Instructor tip:</em> Put whichever side you want to emphasize more <strong>second</strong>, because readers remember the final block most strongly!</li>
          </ul>
          <div class="callout">
            <strong>Model Outline — Deciding Between Two Job Offers (Slide 12):</strong>
            <ul>
              <li><strong>I. Introduction</strong> — <em>Thesis statement:</em> "One way to decide between two job offers is to compare them on important points."</li>
              <li><strong>II. Body</strong>
                <ul>
                  <li><strong>A. Similarities:</strong> 1. Benefits &bull; 2. Commute distance from home</li>
                  <li><strong>B. Differences:</strong> 1. Salary &bull; 2. Opportunities for advancement &bull; 3. Workplace atmosphere</li>
                </ul>
              </li>
              <li><strong>III. Conclusion</strong></li>
            </ul>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> نظام ال Block في مقال المقارنة معناه انك تجمع كل اوجه التشابه في بلوك لوحده وبعدين جملة ربط تنقلك لاوجه الاختلاف وبعدين تجمع كل اوجه الاختلاف في بلوك تاني لوحده وممكن تبدأ بالتشابه او بالاختلاف حسب تركيزك بس الافضل تخلي الحاجة الاهم في الاخر عشان تفضل في دماغ القارئ وبص على مثال مقارنة وظيفتين في التشابه حط المزايا والمسافة وفي الاختلاف حط المرتب والترقية وجو الشغل</div>
        `
      },
      {
        heading: "3. Five Suggestions for a Successful Essay (Slide 14) + Model (Slide 15)",
        html: `
          <div class="grid-2">
            <div class="mini-card">
              <h4>5 Keys to Success (Slide 14)</h4>
              <ol>
                <li><strong>Choose a topic that you can argue:</strong> Pick subjects that lead to a meaningful insight or decision, not a trivial list.</li>
                <li><strong>Use a Venn Diagram:</strong> Brainstorm similarities and differences before outlining.</li>
                <li><strong>Discuss both items equally:</strong> Give fair space and detail to both Subject A and Subject B (avoid writing 4 sentences about Subject A and 1 sentence about Subject B).</li>
                <li><strong>Remember to connect your ideas:</strong> Use comparison/contrast transitions and a bridge between blocks.</li>
                <li><strong>Use the conclusion well:</strong> Restate your thesis in fresh words and summarize your main points.</li>
              </ol>
            </div>
            <div class="mini-card">
              <h4>Worked Example: Online vs. Classroom Learning (Slide 15)</h4>
              <ul>
                <li><strong>Block 1 — Similarities:</strong>
                  <ul>
                    <li>Both methods <u>help students gain knowledge</u>.</li>
                    <li>Both require students to <u>complete assignments</u>.</li>
                    <li>Both allow students to <u>learn from teachers</u>.</li>
                  </ul>
                </li>
                <li><strong>Transition Sentence:</strong> <em>"<u>Although both methods have similar goals, they differ in several ways.</u>"</em></li>
                <li><strong>Block 2 — Differences:</strong>
                  <ul>
                    <li>Online learning takes place over the internet.</li>
                    <li>Classroom learning takes place in a physical classroom.</li>
                    <li>Online learning offers more flexibility, <strong>while</strong> classroom learning provides face-to-face interaction.</li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> عشان تكتب مقال مقارنة جامد الدكتورة ادتك خمس نصايح تختار موضوع فيه نقاش وتعمل Venn Diagram وتتكلم عن الحاجتين بالتساوي متظلمش واحد على حساب التاني وتربط افكارك بروابط واضحة وتلخص في الخاتمة وفي مثال الاونلاين والحضوري بلوك 1 لم التشابهات كلها زي ان الاتنين بيزودوا المعرفة وفيهم واجبات ومعلمين وبعدين جملة ربط وبعدين بلوك 2 لم الاختلافات زي الانترنت مقابل القاعة والمرونة مقابل التفاعل وجها لوجه</div>
        `
      },
      {
        heading: "4. Practice: 'Japan and the United States' & Pair Assignment (Slides 16–18)",
        html: `
          <p>Slides 16–17 ask you to read, analyze, and draw a Venn diagram for <strong>"Japan and the United States: Different but Alike."</strong> Here is the complete breakdown of every detail in Slide 17's visual summary:</p>
          <div class="callout tip">
            <strong>Central Insight:</strong> While appearing to be opposites in social hierarchy, diversity, and values, Japanese and American societies share deep roots in cultural origins, consumer habits, and work ethics.
          </div>
          <table>
            <thead>
              <tr><th>Venn Section</th><th>Point</th><th>Details from Slide 17</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Difference 1</strong></td><td>Population Diversity</td><td><strong>Japan:</strong> Mostly a single ethnicity (homogeneous population) &bull; <strong>U.S.:</strong> Encompasses diverse global ethnicities (heterogeneous population).</td></tr>
              <tr><td><strong>Difference 2</strong></td><td>Social Values</td><td><strong>Japan:</strong> Values formality and group cooperation/harmony &bull; <strong>U.S.:</strong> Prizes individualism and informality.</td></tr>
              <tr><td><strong>Difference 3</strong></td><td>Scale of Innovation</td><td><strong>Japan:</strong> Focuses on miniature items like transistors (Miniature Scale) &bull; <strong>U.S.:</strong> Produces large-scale items like airplanes (Continental Scale).</td></tr>
              <tr><td><strong>Similarity 1</strong><br /><em>(Overlap)</em></td><td>Foundational Origins</td><td>Both adopted foundational culture from "mother" countries: <strong>China</strong> for Japan, and <strong>Great Britain</strong> for the U.S.</td></tr>
              <tr><td><strong>Similarity 2</strong><br /><em>(Overlap)</em></td><td>Consumer &amp; Fast-Food Culture</td><td>Both societies love shopping, convenience products, vending machines, and popular fast-food dining.</td></tr>
              <tr><td><strong>Similarity 3</strong><br /><em>(Overlap)</em></td><td>Work Dedication &amp; Stress</td><td>Both nations heavily emphasize long work hours, resulting in high stress and impacts on family life.</td></tr>
            </tbody>
          </table>

          <div class="practice-box">
            <div class="practice-header">
              <strong>Slide 18 Pair Assignment: Freelancing vs. Full-Time Employment (+ Venn Diagram)</strong>
              <button class="toggle-ans-btn" type="button">Show Sample Venn &amp; Block Outline</button>
            </div>
            <p>In pairs, draw a Venn Diagram and write a compare-and-contrast essay on <em>Freelancing vs. Full-time employment</em>.</p>
            <div class="answer-panel" hidden>
              <ul>
                <li><strong>Freelancing Only:</strong> Flexible daily hours, remote freedom, variable/project-based income, self-managed taxes &amp; health insurance.</li>
                <li><strong>Similarities (Overlap):</strong> Both require professional deadlines, technical skill, client/manager communication, and self-discipline to succeed.</li>
                <li><strong>Full-Time Employment Only:</strong> Fixed office schedule, steady monthly paycheck, paid vacation/benefits, clear supervisor hierarchy.</li>
                <li><strong>Sample Thesis:</strong> <em>"Although freelancing and full-time employment both demand strong self-discipline and professional skills, they differ significantly in income stability, daily scheduling, and workplace benefits."</em></li>
              </ul>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> تدريب اليابان وامريكا حلو اوي وبيلخص النظام كله هما مختلفين في تلات حاجات التنوع السكاني اليابان شعب متجانس تقريبا وامريكا خليط جنسيات وفي القيم اليابان بتحب الرسمية والتعاون الجماعي وامريكا بتحب الفردية وفي حجم الصناعة اليابان مبدعة في الحاجات الصغيرة زي الترانزستور وامريكا في الحاجات العملاقة زي الطيارات بس متشابهين في تلات حاجات الاتنين خدوا ثقافة اساسية من بلاد ام زي الصين وبريطانيا والاتنين عندهم ثقافة استهلاك واكل سريع وماكينات بيع والاتنين بيشتغلوا ساعات طويلة فبيعانوا من الضغط العصبي واخر السلايد طلب واجب ثنائي عن الفريلانسنج مقابل الشغل الثابت</div>
        `
      }
    ]
  },
  {
    id: "lec-9",
    shortTitle: "Lecture 9",
    subtitle: "Point-by-Point Pattern, Outlines & Analysis",
    file: "Files/Lecture-9.pdf",
    pages: 16,
    kicker: "Essay Writing II • Lecture 9",
    title: "Compare/Contrast Essays: The Point-by-Point Organizational Pattern",
    toc: [
      "01. Contrast Signals Quiz & ; although Trap",
      "02. Point-by-Point Pattern Deep Dive",
      "03. Block vs. Point-by-Point Comparison",
      "04. Exercise 1 & 2 (Thesis & Outlines)",
      "05. Reading & Writing Tasks"
    ],
    sections: [
      {
        heading: "1. Contrast Signal Words Quiz & Punctuation Trap (Slides 3–4)",
        html: `
          <div class="practice-box">
            <div class="practice-header">
              <strong>Slide 3 Exercise + Slide 4 Punctuation Rule</strong>
              <button class="toggle-ans-btn" type="button">Show Complete Solutions &amp; Grammar Explanation</button>
            </div>
            <ol>
              <li>______ her brother, who loves to run outside every morning, Sarah prefers to stay indoors and read. (Both / However / Unlike)</li>
              <li>Summer days are long and warm, ______ winter days are short and cold. (Where / whereas / whileas)</li>
              <li>The math exam was surprisingly easy; ______, the history test was very difficult. (but / although / in contrast)</li>
              <li>The first chapter of the novel was slow and boring; ______, the second chapter quickly became exciting. (but / both / contrast / however)</li>
              <li>______ the heavy rain, the hikers continued climbing the mountain. (However / Although / Inspite / Despite)</li>
            </ol>
            <div class="answer-panel" hidden>
              <ol>
                <li><strong>Unlike</strong> — Followed by a noun phrase (<em>her brother, who...</em>). <em>Both</em> shows similarity, and <em>However</em> cannot precede a noun phrase directly like a preposition.</li>
                <li><strong>whereas</strong> — Contrasts two direct opposites after a comma. <em>Where</em> refers to place; <em>"whileas"</em> is a non-existent word!</li>
                <li><strong>in contrast</strong> — Sits between <code>;</code> and <code>,</code>. <em>but</em> is a coordinator (takes a comma, never <code>; but,</code>); <em>although</em> is a subordinator!</li>
                <li><strong>however</strong> — Sits between <code>;</code> and <code>,</code> to introduce an unexpected shift (slow &rarr; exciting). <em>contrast</em> alone isn't a conjunctive adverb (it must be <em>in contrast</em>).</li>
                <li><strong>Despite</strong> — Followed by the noun phrase <em>"the heavy rain"</em>. <em>However</em> and <em>Although</em> take full clauses; <em>"Inspite"</em> is misspelled (it must be two words + <em>of</em>: <em>In spite of</em>).</li>
              </ol>
              <div class="callout warn" style="margin-top:0.65rem;">
                <strong>Slide 4 Punctuation Trap — Why <code>; although,</code> is WRONG:</strong><br />
                <span class="tag-bad">Wrong</span> <em>"The math exam was surprisingly easy<strong>; although,</strong> the history test was very difficult."</em><br />
                <span class="tag-good">Correct</span> <em>"The math exam was surprisingly easy <strong>although</strong> the history test was very difficult."</em><br />
                <strong>Why?</strong> Because <code>although</code> is a <strong>subordinating conjunction</strong> (like <em>because</em>), NOT a conjunctive adverb (like <em>however</em> or <em>in contrast</em>). Never trap <code>although</code> between a semicolon and a comma!
              </div>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> المحاضرة التاسعة بتبدأ بخمس اسئلة مهمين جدا على روابط الاختلاف وفيها فخ امتحان مشهور اوي في سلايد 4 اوعى تكتب فاصلة منقوطة وبعدها although وبعدها فاصلة لان although رابط تبعي زي because مش ظرف ربط زي however فبتتحط بين الجملتين من غير فاصلة منقوطة ولا فاصلة بعدها كمان خد بالك كلمة whileas مش موجودة في الانجليزي اصلا الصح whereas وكلمة Inspite غلط الصح Despite او كلمتين In spite of</div>
        `
      },
      {
        heading: "2. Point-by-Point Organizational Pattern (Slides 5–8)",
        html: `
          <p>Instead of grouping all similarities in one big block and all differences in another, the <strong>Point-by-Point Organizational Pattern</strong> organizes the essay <strong>by factor (point of comparison)</strong>. Each factor gets its own body paragraph!</p>
          <ul>
            <li><strong>Point of Comparison as Paragraph Topic:</strong> Each body paragraph focuses on <strong>one single factor</strong> (e.g., Paragraph 1 = Salary, Paragraph 2 = Benefits, Paragraph 3 = Atmosphere).</li>
            <li><strong>Sequential Analysis:</strong> Inside each body paragraph, you analyze <strong>Subject A and Subject B side-by-side</strong> on that single factor before moving to the next factor.</li>
            <li><strong>Direct Comparison:</strong> You use comparison and contrast signal words <em>inside</em> every paragraph to shift smoothly back and forth between Subject A and Subject B.</li>
          </ul>

          <div class="chain-flow">
            <span class="chain-node"><strong>1. Introduction &amp; Thesis</strong><br /><small>Sets up comparison + lists factors</small></span>
            <span class="chain-arrow">&rarr;</span>
            <span class="chain-node"><strong>2. Body 1: Point 1 (Salary)</strong><br /><small>Discuss Subject A vs. Subject B</small></span>
            <span class="chain-arrow">&rarr;</span>
            <span class="chain-node"><strong>3. Body 2: Point 2 (Benefits)</strong><br /><small>Discuss Subject A vs. Subject B</small></span>
            <span class="chain-arrow">&rarr;</span>
            <span class="chain-node"><strong>4. Body 3: Point 3 (Atmosphere)</strong><br /><small>Discuss Subject A vs. Subject B</small></span>
            <span class="chain-arrow">&rarr;</span>
            <span class="chain-node"><strong>5. Conclusion</strong><br /><small>Restate thesis, summarize &amp; synthesize</small></span>
          </div>

          <table>
            <thead>
              <tr><th>Comparison Dimension</th><th>Block Organization (Lecture 8)</th><th>Point-by-Point Organization (Lecture 9)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Body Paragraph Structure</strong></td><td>Block 1 = Similarities; Block 2 = Differences</td><td>Body 1 = Point 1 (A vs B); Body 2 = Point 2 (A vs B); Body 3 = Point 3 (A vs B)</td></tr>
              <tr><td><strong>Reader Experience</strong></td><td>Reader learns all similarities first, then all differences</td><td>Reader compares A and B directly side-by-side on each criterion</td></tr>
              <tr><td><strong>Conclusion Role</strong></td><td>Restates thesis &amp; summarizes blocks</td><td>Synthesizes findings across all points to present a final evaluation</td></tr>
            </tbody>
          </table>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> هنا بنشرح الطريقة التانية لكتابة مقال المقارنة وهي Point by Point ودي معناها انك متجمعش التشابهات كلها لوحدها والاختلافات لوحدها لا انت بتمسك معيار معيار وكل معيار يبقى فقرة لوحده يعني فقرة 1 تتكلم عن المرتب وتقارن فيه الشغلانة الاولى بالتانية فقرة 2 تتكلم عن المزايا وتقارن الاتنين ببعض فقرة 3 تتكلم عن جو الشغل وتقارن الاتنين ببعض وجوه كل فقرة بتتنقل بين الموضوعين باستخدام روابط التشابه والاختلاف</div>
        `
      },
      {
        heading: "3. Exercises 1 & 2: Identifying Patterns in Thesis Statements & Outlines (Slides 9–11)",
        html: `
          <div class="practice-box">
            <div class="practice-header">
              <strong>Exercise 1 (4 Thesis Statements) &amp; Exercise 2 (Outlines A vs. B)</strong>
              <button class="toggle-ans-btn" type="button">Show Complete Analysis</button>
            </div>
            <p><strong>Exercise 1 — Categorize the Thesis Statements (Slides 9–10):</strong></p>
            <ol>
              <li><em>"Although electric cars and gas-powered cars differ significantly in initial purchasing cost, long-term maintenance, and environmental impact, both share identical basic safety standards."</em></li>
              <li><em>"To choose between attending a public university or a private college, a student must evaluate three key areas: tuition costs, campus culture, and degree specialization."</em></li>
              <li><em>"Living in a large city and living in a small town share several unexpected similarities, yet they differ sharply regarding lifestyle pace and housing availability."</em></li>
              <li><em>"Online learning and traditional classroom learning can be effectively evaluated by comparing student-teacher interaction, scheduling flexibility, and overall assessment methods."</em></li>
            </ol>
            <p><strong>Exercise 2 — Identify the Essay Outlines (Slide 11):</strong></p>
            <ul>
              <li><strong>Outline A:</strong> Body 1 = Similarities in diet and exercise habits (athletes vs. military personnel) &bull; Body 2 = Differences in daily schedules, performance pressure, and career longevity.</li>
              <li><strong>Outline B:</strong> Body 1 = Financial Stability (full-time vs. freelancing: regular paycheck vs. variable income) &bull; Body 2 = Work Schedule (set office hours vs. flexible hours) &bull; Body 3 = Career Autonomy (supervisor-driven vs. self-directed).</li>
            </ul>
            <div class="answer-panel" hidden>
              <p><strong>Exercise 1 Breakdown:</strong></p>
              <ul>
                <li><strong>Thesis #2 &amp; Thesis #4 &rarr; Point-by-Point Pattern:</strong> Notice the exact 3-factor list in each! (#2 gives <em>tuition costs, campus culture, degree specialization</em>; #4 gives <em>student-teacher interaction, scheduling flexibility, assessment methods</em>—each factor becomes its own body paragraph.)</li>
                <li><strong>Thesis #3 &rarr; Block Pattern:</strong> Explicitly splits the essay into two blocks: <em>"several unexpected similarities"</em> (Block 1) vs. <em>"differ sharply..."</em> (Block 2).</li>
                <li><strong>Thesis #1 &rarr; Mixed / Point-by-Point (or Block):</strong> Highlights both shared safety standards and 3 distinct comparison factors (cost, maintenance, environmental impact), making it easy to organize either factor-by-factor or as a Block essay (similarities vs. differences).</li>
              </ul>
              <p><strong>Exercise 2 Breakdown:</strong></p>
              <ul>
                <li><strong>Outline A = Block Pattern</strong> (Body 1 groups all similarities together; Body 2 groups all differences together).</li>
                <li><strong>Outline B = Point-by-Point Pattern</strong> (each body paragraph takes one criterion—Financial Stability, Work Schedule, Career Autonomy—and compares full-time vs. freelancing side-by-side).</li>
              </ul>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> التدريبين دول بيعلموك تميز النظام من شكل ال thesis ومن شكل ال outline لو لقيت ال thesis بتذكر تلات معايير محددة زي مصاريف الجامعة وثقافة الحرم والتخصص يبقى ده على طول Point by Point اما لو قالت فيه تشابهات واختلافات ومقسمة فقرة للتشابه وفقرة للاختلاف زي Outline A يبقى ده Block انما Outline B مقسم لاستقرار مالي ومواعيد عمل واستقلالية مهنية وفي كل فقرة بيقارن الفريلانسنج بالشغل الثابت يبقى ده Point by Point</div>
        `
      },
      {
        heading: "4. Reading & Writing Tasks (Slides 12–14)",
        html: `
          <ul>
            <li><strong>Slide 12 (Read &amp; Analyze):</strong> <em>Alligator vs. Crocodile</em> — Identify the points of comparison (e.g., snout shape, habitat, teeth visibility, temperament) and see how the essay shifts between both reptiles inside each paragraph.</li>
            <li><strong>Slide 13 (Exercise 4 — Writing Task):</strong> Write the two missing body paragraphs (Paragraph 2 and Paragraph 3) following the <strong>Point-by-Point structure</strong>.</li>
            <li><strong>Slide 14 (Exercise 4 — Essay Writing):</strong> Write a compare and contrast essay on ONE of the following:
              <ol>
                <li><strong>Studying alone vs. Studying in a group</strong> <em>(Sample 3 factors: Focus/distraction, Understanding difficult concepts, Pace &amp; scheduling)</em></li>
                <li><strong>Reading physical books vs. reading e-books</strong> <em>(Sample 3 factors: Eye comfort, Portability/storage, Note-taking &amp; search features)</em></li>
              </ol>
            </li>
          </ul>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> اخر جزء في المحاضرة التاسعة بيطلب منك تقرا وتحليل نص التمساح والقاطور Alligator vs Crocodile وتكمل فقرتين ناقصين بنظام Point by Point وبعدين تكتب مقال مقارنة يا اما عن المذاكرة لوحدك مقابل المذاكرة في جروب يا اما عن الكتب الورقية مقابل الكتب الالكترونية</div>
        `
      }
    ]
  },
  {
    id: "lec-10",
    shortTitle: "Lecture 10",
    subtitle: "Grammar Rules, Student Mistakes & 5-Sentence Formula",
    file: "Files/Lecture-10.pdf",
    pages: 16,
    kicker: "Essay Writing II • Lecture 10",
    title: "Comparison/Contrast Signal Words, 4 Grammar Rules & 5-Sentence Blueprint",
    toc: [
      "01. Parts 1–3 Review Exercises",
      "02. Common Student Writing Mistakes",
      "03. Complete Comparison & Contrast Signals",
      "04. 4 Grammar & Punctuation Rules",
      "05. Combining, Error Hunt & Fill-in-the-Blanks",
      "06. 5-Sentence Formula + Textbook vs. E-book Model"
    ],
    sections: [
      {
        heading: "1. Parts 1, 2 & 3 Review Exercises (Slides 2–3, 6)",
        html: `
          <div class="practice-box">
            <div class="practice-header">
              <strong>Transition Choice, Structure Identification &amp; Guided Outlining</strong>
              <button class="toggle-ans-btn" type="button">Show All Answers &amp; Explanations</button>
            </div>
            <p><strong>Part 1 — Transition Signal Choice (Slide 2):</strong></p>
            <ol>
              <li>Both online classes and traditional lectures require self-discipline; ______ (similarly / in contrast / although), students in both formats must manage their study time effectively.</li>
              <li>______ (While / Despite / Likewise) studying abroad exposes students to a new culture, it can also cause temporary homesickness.</li>
              <li>Electric cars produce zero daily emissions; ______ (on the other hand / just as / alike), gasoline cars emit harmful greenhouse gases into the atmosphere.</li>
              <li>Living in a small town is quiet and affordable, ______ (whereas / similar to / both) living in a large city offers more career opportunities and cultural activities.</li>
              <li>______ (In spite of / Even though / Unlike) the high cost of tuition at private universities, many students choose them for smaller class sizes and specialized programs.</li>
            </ol>
            <p><strong>Part 2 — Structure ID (Slide 3):</strong> Plan A (Public Transport vs. Driving across Cost, Convenience, Environmental Impact) &amp; Plan B (Living at home vs. University dorm: Para 1 similarities, Para 2 differences).</p>
            <p><strong>Part 3 — Guided Outlining (Slide 6):</strong> Complete Body A, B, C for <em>Working from Home vs. Working in an Office</em> given thesis: <em>"...differ significantly in scheduling flexibility, workspace environment, and social interaction."</em></p>
            <div class="answer-panel" hidden>
              <p><strong>Part 1 Answers:</strong></p>
              <ol>
                <li><strong>similarly</strong> — Both halves express a shared requirement (self-discipline &amp; time management).</li>
                <li><strong>While</strong> — Followed by a full clause (<em>studying abroad exposes...</em>); <em>Despite</em> needs a noun phrase, and <em>Likewise</em> shows similarity.</li>
                <li><strong>on the other hand</strong> — Contrasts zero emissions vs. harmful gases between <code>;</code> and <code>,</code>.</li>
                <li><strong>whereas</strong> — Directly contrasts small town vs. large city after a comma.</li>
                <li><strong>In spite of</strong> — Followed by a noun phrase (<em>the high cost of tuition at private universities</em>). <em>Even though</em> requires a verb clause; <em>Unlike</em> compares two nouns directly rather than conceding a circumstance.</li>
              </ol>
              <p><strong>Part 2 Answers:</strong> Plan A = <strong>Point-by-Point Organization</strong> (3 separate factors: Cost, Convenience, Environmental Impact) &bull; Plan B = <strong>Block Organization</strong> (Para 1 = Similarities block, Para 2 = Differences block).</p>
              <p><strong>Part 3 Answers (Matches Thesis Order!):</strong></p>
              <ul>
                <li><strong>A. Point 1: Scheduling flexibility</strong> (Home flexible hours vs. Office fixed 9-to-5 hours)</li>
                <li><strong>B. Point 2: Workspace environment</strong> (Home comfort/potential distractions vs. Office professional equipment/commute)</li>
                <li><strong>C. Point 3: Social interaction</strong> (Home isolation/video calls vs. Office face-to-face teamwork)</li>
              </ul>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> المحاضرة العاشرة بتبدأ بتلات تدريبات مهمين جدا في Part 1 بتختار رابط مناسب حسب التشابه او الاختلاف وحسب اللي بعده اسم ولا جملة كاملة وفي Part 2 بتميز الخطة A انها Point by Point عشان مقسمة تكلفة وراحة وتاثير بيئي اما الخطة B فهي Block عشان فقرة للتشابه وفقرة للاختلاف وفي Part 3 بتاخد المعطيات من جملة ال thesis نفسها اللي هي مرونة الوقت وبيئة الشغل والتفاعل الاجتماعي وتحطهم عناوين لتلات فقرات في الشغل من البيت مقابل المكتب</div>
        `
      },
      {
        heading: "2. Common Student Mistakes & Instructor Feedback (Slides 4–5)",
        html: `
          <p>Slides 4 and 5 capture real mistakes the instructor noticed while grading student paragraphs. Fixing these small details immediately boosts your writing grade:</p>
          <table>
            <thead>
              <tr><th>Slide Note</th><th>Common Mistake (<span class="tag-bad">Wrong</span>)</th><th>Exact Fix (<span class="tag-good">Right</span>) &amp; Why</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Double Subject</strong></td><td><em>"Social media <u>it</u> can..."</em><br /><em>"Teenagers <u>they</u> are..."</em></td><td><strong>"Social media can..."</strong> / <strong>"Teenagers are..."</strong> — Never repeat a noun subject with a pronoun right after it!</td></tr>
              <tr><td><strong>Affect vs. Effect</strong></td><td><em>"affects <u>on</u> teenagers' health"</em></td><td><strong>"Staying up late affects teenagers' health."</strong> (<em>affect</em> is a verb, no <em>on</em>) = <strong>"It has an effect on..."</strong> (<em>effect</em> is a noun, uses <em>on</em>).</td></tr>
              <tr><td><strong>"alot" Spelling</strong></td><td><em>"alot"</em></td><td><strong>"a lot of"</strong> — <em>alot</em> is not a word; always write <code>a lot</code> (two words), plus <code>of</code> before a noun (<em>a lot of students</em>).</td></tr>
              <tr><td><strong>Unnecessary "The"</strong></td><td><em>"<u>The</u> technology is useful."</em></td><td><strong>"Technology is useful."</strong> — Do not put <em>the</em> before general abstract/uncountable nouns.</td></tr>
              <tr><td><strong>Modal Verbs</strong></td><td><em>"They should <u>using</u>..."</em> / <em>"They must <u>to sleep</u>..."</em></td><td>Rule: <strong>Modal verb (+ <em>to</em> only for semi-modals like <em>have to</em>) + V.inf (base verb)</strong>: <em>"They should <strong>use</strong>"</em>, <em>"They must <strong>sleep</strong>"</em>, <em>"They have <strong>to sleep</strong> early."</em></td></tr>
              <tr><td><strong>Verb Tense</strong></td><td>Mixing tenses randomly</td><td>Keep present tense consistent: <em>"People <strong>use / are using</strong> social media a lot."</em></td></tr>
              <tr><td><strong>Paragraph Title</strong></td><td>Forgetting a title</td><td>Always include a centered <strong>Title of the paragraph</strong> (e.g., <em>The Impact of Social Media on Sleep</em>).</td></tr>
              <tr><td><strong>No Contractions</strong></td><td><em>"Isn't"</em>, <em>"Hasn't"</em></td><td>In formal academic essays, write full forms: <strong>"is not"</strong>, <strong>"has not"</strong>.</td></tr>
              <tr><td><strong>Supporting Ideas (Slide 5)</strong></td><td>Writing only 2 ideas, OR listing 3 ideas with no details</td><td><strong>2 ideas &rarr; THREE SUPPORTING IDEAS</strong>, and <strong>never leave them bare</strong>—always add <strong>supporting details</strong> (reasons, examples, explanations) for all 3 ideas!</td></tr>
            </tbody>
          </table>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> الجزء ده مهم جدا لانه عبارة عن تجميعة لاخطاء الطلاب الحقيقية اللي الدكتورة بتحاسبك عليها في التصحيح اول غلطة انك تكرر الفاعل مرتين وتقول Social media it can لا هي كلمة واحدة بس تاني غلطة كلمة affects فعل مبياخدش on انما has an effect on هي اللي بتاخد on تالت غلطة كلمة alot غلط لازم تبقى كلمتين a lot of رابع غلطة متكتبش The قبل كلمة technology طول ما بتتكلم بشكل عام خامس غلطة بعد الافعال الناقصة زي should و must تحط الفعل في المصدر من غير ing اما have to هي اللي بتاخد to سادس غلطة اكتب عنوان للبراجراف سابع غلطة ممنوع الاختصارات في المقال الاكاديمي زي isnt و hasnt لازم تكتب is not و has not كاملة وتامن غلطة لازم تكتب تلات افكار داعمة مش اتنين بس وكل فكرة تشرحها بتفاصيل وامثلة</div>
        `
      },
      {
        heading: "3. Complete Comparison & Contrast Signal Words + 4 Grammar Rules (Slides 7–10)",
        html: `
          <div class="grid-2">
            <div class="mini-card">
              <h4>Comparing Linking Words — Similarities (Slide 8)</h4>
              <ul>
                <li><strong>Transition Phrases &amp; Adverbs:</strong> <code>similarly</code>, <code>likewise</code>, <code>also</code>, <code>too</code><br />
                  <em>Ex: "Online classes require discipline<strong>; similarly,</strong> in-person classes demand time management."</em></li>
                <li><strong>Subordinators:</strong> <code>as</code>, <code>just as</code> <em>(requires a comma when showing comparison!)</em><br />
                  <em>Ex: "<strong>Just as</strong> Tokyo has dense transit<strong>,</strong> New York relies heavily on subways."</em></li>
                <li><strong>Coordinators:</strong> <code>both...and</code>, <code>not only...but also</code>, <code>neither...nor</code><br />
                  <em>Ex: "<strong>Both</strong> printed books <strong>and</strong> e-books help students learn."</em></li>
                <li><strong>Prepositions &amp; Verbs:</strong> <code>like (+ noun)</code>, <code>similar to</code>, <code>(be) alike</code>, <code>compare to/with</code><br />
                  <em>Ex: "<strong>Like</strong> running, swimming builds endurance." / "The two cities <strong>are alike</strong> in climate."</em></li>
              </ul>
            </div>
            <div class="mini-card">
              <h4>Contrast Signal Words — Differences (Slide 9)</h4>
              <ul>
                <li><strong>Unexpected Results:</strong> Connects surprising/unexpected contrasts using <code>however</code>, <code>although</code>, <code>even though</code>, <code>despite</code>, <code>in spite of</code> (and coordinator <code>but</code>).<br />
                  <em>Slide Example: "Doctors say that 'fad' diets do not work, <strong>but</strong> many people still try them."</em></li>
                <li><strong>Direct Opposition:</strong> Contrasts direct opposites using <code>in contrast</code>, <code>on the other hand</code>, <code>whereas</code>, <code>while</code>, <code>differ from</code>, <code>(be) unlike</code>.<br />
                  <em>Ex: "Coffee has caffeine<strong>, whereas</strong> herbal tea is caffeine-free."</em></li>
                <li><strong>Punctuation Note:</strong> Always use a <strong>comma</strong> with subordinators <code>while</code> and <code>whereas</code>!</li>
              </ul>
            </div>
          </div>

          <div class="callout warn">
            <strong>The 4 Grammar &amp; Punctuation Rules (Slide 10 — All 4 Examples Solved):</strong>
            <ol>
              <li><strong>Rule 1 (<code>while</code> and <code>whereas</code> + comma):</strong> Always separate the contrasting clause with a comma.<br />
                <em>Slide 10 #1:</em> "San Francisco is cool during the summer<strong>, whereas</strong> Los Angeles is generally hot."</li>
              <li><strong>Rule 2 (<code>Despite / In spite of</code> + Noun / Gerund):</strong> Never put a full Subject+Verb clause after <em>despite</em> or <em>in spite of</em>; use <em>although / even though</em> for a clause.<br />
                <em>Slide 10 #2(a):</em> "<strong>Although</strong> the company's net profit declined last year, its overall sales increased." <em>(clause &rarr; Although)</em><br />
                <em>Slide 10 #2(b):</em> "<strong>Despite</strong> 10 years of strict dieting, he struggled to lose weight." <em>(noun phrase &rarr; Despite)</em></li>
              <li><strong>Rule 3 (NEVER use two contrast transition signals together):</strong> Choose ONE contrast connector per contrast—never double up!<br />
                <em>Slide 10 #3:</em> <span class="tag-bad">Wrong</span> "<strong>Although</strong> international students face severe culture shock, <strong>but</strong> their communication skills improve over time." &rarr; <span class="tag-good">Fix</span> Remove <strong>but</strong>!</li>
              <li><strong>Rule 4 (Conjunctive adverbs &rarr; semicolon before, comma after):</strong> Words like <code>however</code>, <code>in contrast</code>, <code>on the other hand</code>, and <code>similarly</code> must take a <strong>semicolon (;) before</strong> and a <strong>comma (,) after</strong> when joining two independent clauses.<br />
                <em>Slide 10 #4:</em> "Tuition at a community college is low<strong>; on the other hand,</strong> tuition at private schools is high."</li>
            </ol>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> هنا عندنا الخلاصة كلها بتاعة كلمات المقارنة والتباين واربع قواعد جرامر وترقيم لازم تحفظهم صم اول قاعدة while و whereas دايما بياخدوا فاصلة تاني قاعدة Despite و In spite of بيجي وراهم اسم او فعل اخره ing بس ممنوع يجي وراهم جملة كاملة ولو عندك جملة كاملة استخدم Although تالت قاعدة اوعى تحط رابطين اختلاف مع بعض في نفس الجملة يعني ممنوع تقول Although وبعدها في النص but او Despite وبعدها however رابع قاعدة ظروف الربط زي however و in contrast و on the other hand و similarly لو جت بين جملتين كاملتين لازم يتحط قبلها فاصلة منقوطة وبعدها فاصلة عادية</div>
        `
      },
      {
        heading: "4. Sentence Combining, Error Hunt & Fill-in-the-Blanks (Slides 11–13)",
        html: `
          <div class="practice-box">
            <div class="practice-header">
              <strong>All 3 Practice Activities Solved &amp; Explained (Slides 11–13)</strong>
              <button class="toggle-ans-btn" type="button">Show Every Solution &amp; Rule</button>
            </div>
            <p><strong>Slide 11 — Sentence Combining:</strong> (1) Solar energy vs. Fossil fuels [Whereas] &bull; (2) Train travel vs. Bus travel [similarly] &bull; (3) Crowded public transport vs. Subway preference [despite].</p>
            <p><strong>Slide 12 — Find the Mistake:</strong> 4 faulty contrast sentences.</p>
            <p><strong>Slide 13 — Fill in the Blanks (Swimming vs. Running):</strong> Box: <em>both...and | on the other hand | similarly | although | unlike</em></p>
            <div class="answer-panel" hidden>
              <p><strong>Slide 11 (Sentence Combining):</strong></p>
              <ol>
                <li><em>Solar energy is renewable and unlimited<strong>, whereas</strong> fossil fuels are limited and cause environmental pollution.</em> (Rule 1: comma before <em>whereas</em>!)</li>
                <li><em>Train travel allows passengers to relax and enjoy the landscape<strong>; similarly,</strong> bus travel offers a scenic view of the countryside.</em> (Rule 4: semicolon before + comma after <em>similarly</em>!)</li>
                <li><em><strong>Despite</strong> being crowded during peak hours, many commuters prefer taking the subway to avoid highway traffic.</em> (Or: <em><strong>Despite</strong> the crowds during peak hours...</em> — Rule 2: gerund or noun phrase after <em>despite</em>!)</li>
              </ol>

              <p><strong>Slide 12 (Find the Mistake):</strong></p>
              <ol>
                <li><em>Although he exercised every day, <del>but</del> he did not lose weight.</em> &rarr; Remove <code>but</code> (Rule 3: never use two contrast signals).</li>
                <li><em>Despite studying hard for the exam, <del>however</del> she failed to get an A.</em> &rarr; Remove <code>however</code> (Rule 3: never combine <em>Despite</em> + <em>however</em>).</li>
                <li><em>Coffee contains caffeine<strong>,</strong> whereas herbal tea is caffeine-free.</em> &rarr; Add a comma before <code>whereas</code> (Rule 1).</li>
                <li><em>In spite of <strong>the heavy rain</strong>, we went hiking in the mountains.</em> &rarr; Change the clause <em>"the rain was heavy"</em> into the noun phrase <em>"the heavy rain"</em> (Rule 2).</li>
              </ol>

              <p><strong>Slide 13 (Fill in the Blanks — Swimming vs. Running):</strong></p>
              <ul>
                <li><strong>Blank 1:</strong> <strong>both</strong> (<em>"Swimming and running are <strong>both</strong> popular forms of aerobic exercise..."</em>)</li>
                <li><strong>Blank 2:</strong> <strong>Although</strong> (<em>"<strong>Although</strong> running requires minimal equipment..., swimming requires access to a pool..."</em> — followed by full clause!)</li>
                <li><strong>Blank 3:</strong> <strong>On the other hand</strong> (<em>"<strong>On the other hand,</strong> running puts high stress on joints..."</em> — conjunctive adverb followed by a comma!)</li>
                <li><strong>Blank 4:</strong> <strong>whereas / while</strong> (<em>"...puts high stress on joints, <strong>whereas</strong> swimming is a low-impact sport..."</em> — note that grammatically a clause subordinator like <code>whereas/while</code> is needed here, though Slide 13's printed word box listed <code>similarly</code> instead of <code>whereas/while</code>).</li>
                <li><strong>Blank 5:</strong> <strong>Unlike</strong> (<em>"<strong>Unlike</strong> these physical differences, both activities effectively burn calories..."</em> — followed by a noun phrase, <em>these physical differences</em>).</li>
              </ul>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> التدريبات التلاتة دول بيطبقوا على الاربع قواعد بالحرف في دمج الجمل لو استخدمت whereas حط قبلها فاصلة ولو استخدمت similarly بين جملتين حط قبلها فاصلة منقوطة وبعدها فاصلة ولو استخدمت despite حول الجملة لاسم او فعل اخره ing وفي تدريب طلع الغلطة بتشيل but بعد Although وبتشيل however بعد Despite وبتحط فاصلة قبل whereas وبتصلح الجملة بعد In spite of لاسم اللي هو the heavy rain وفي تدريب اكمل السباحة والجري كل فراغ بيتحل حسب الجرامر اللي بعده اسم ولا جملة كاملة</div>
        `
      },
      {
        heading: "5. The 5-Sentence Point-by-Point Paragraph Formula (Slides 14–16)",
        html: `
          <p>Lecture 10 gives you a foolproof <strong>5-sentence blueprint</strong> for writing a Point-by-Point body paragraph—plus a full annotated example comparing <strong>Printed Textbooks vs. E-books</strong>:</p>
          <div class="sentence-breakdown">
            <div class="sentence-row">
              <span class="sentence-label">Sentence 1 — Topic Sentence</span>
              <strong>Role:</strong> Introduce both subjects and state that they share key similarities and differences.<br />
              <em>Slide 15 Model:</em> "<strong>Although</strong> digital technology has introduced e-books to modern education, physical textbooks remain widely popular among students."
            </div>
            <div class="sentence-row">
              <span class="sentence-label">Sentence 2 — Similarity</span>
              <strong>Role:</strong> Compare both subjects using a comparison signal word (<code>both...and</code>, <code>similarly</code>, <code>likewise</code>, <code>as</code>).<br />
              <em>Slide 15 Model:</em> "<strong>Both</strong> printed textbooks <strong>and</strong> e-books provide essential learning material and allow students to highlight key information."
            </div>
            <div class="sentence-row">
              <span class="sentence-label">Sentence 3 — Direct Contrast</span>
              <strong>Role:</strong> Contrast both subjects on a specific factor using a contrast signal word (<code>however</code>, <code>in contrast</code>, <code>whereas</code>, <code>while</code>).<br />
              <em>Slide 15 Model:</em> "<strong>However,</strong> reading on a digital screen for long hours can cause severe eye strain<strong>, whereas</strong> paper pages are much gentler on the eyes."
            </div>
            <div class="sentence-row">
              <span class="sentence-label">Sentence 4 — Concession / Second Contrast</span>
              <strong>Role:</strong> Highlight another difference using a concession/contrast signal word (<code>although</code>, <code>despite</code>, <code>even though</code>, <code>on the other hand</code>, <code>while</code>).<br />
              <em>Slide 15 Model:</em> "In addition, <strong>while</strong> e-books offer instant keyword searching, physical books allow readers to physically flip between pages and take handwritten notes easily."
            </div>
            <div class="sentence-row">
              <span class="sentence-label">Sentence 5 — Concluding Sentence</span>
              <strong>Role:</strong> Summarize the main idea using a final concluding sentence.<br />
              <em>Slide 15 Model:</em> "<strong>In conclusion,</strong> choosing between these two formats depends on whether a student prioritises digital portability or traditional reading comfort."
            </div>
          </div>

          <div class="practice-box">
            <div class="practice-header">
              <strong>Slide 16 Final Writing Practice: Train vs. Plane &amp; Small Stores vs. Megastores</strong>
              <button class="toggle-ans-btn" type="button">Show Sample 5-Sentence Paragraph</button>
            </div>
            <p>Apply the exact 5-sentence formula above to either: (1) <em>Traveling by train vs. Traveling by plane</em> OR (2) <em>Small Stores vs. Megastores</em>.</p>
            <div class="answer-panel" hidden>
              <p><strong>Sample Model (Traveling by Train vs. Traveling by Plane — 5 Sentences):</strong><br />
              <strong>[S1]</strong> <em>Although</em> air travel dominates long-distance tourism today, train travel remains a popular alternative with distinct advantages and drawbacks. <strong>[S2]</strong> <em>Both</em> trains <em>and</em> airplanes connect major cities reliably and offer comfortable seating for passengers. <strong>[S3]</strong> <em>However,</em> flying covers international distances in just a few hours<em>, whereas</em> trains require much longer travel times across large countries. <strong>[S4]</strong> <em>On the other hand,</em> trains allow travelers to depart directly from city centers without lengthy security lines, <em>while</em> airplanes require arriving at distant airports hours in advance. <strong>[S5]</strong> <em>In conclusion,</em> selecting between a train and a plane depends on whether a traveler values total speed or relaxed convenience.</p>
            </div>
          </div>
          <div class="ar-explain"><span class="ar-explain-label">شرح بالمصري</span> اخر حتة في المنهج ده كنز بجد الدكتورة ادتك خلطة سحرية من خمس جمل تكتب بيها اي فقرة Point by Point في الامتحان الجملة الاولى هي ال topic sentence وبتعرف الموضوعين الجملة التانية تشابه باستخدام both and او similarly الجملة التالتة اختلاف مباشر باستخدام however او whereas الجملة الرابعة اختلاف تاني او تناقض باستخدام while او although الجملة الخامسة خاتمة تلخص الفكرة ب In conclusion وبص على نموذج الكتب الورقية مقابل الالكترونية وتدريب القطر والطيارة هتلاقي الخمس جمل ماشيين بالمسطرة</div>
        `
      }
    ]
  }
];

// State
let currentMode = "lectures"; // "lectures" | "exams"
let activeLectureId = LECTURES[0].id;
let activeExamId = typeof EXAM_MODELS !== "undefined" && EXAM_MODELS.length ? EXAM_MODELS[0].id : null;
let viewAllMode = false;
let allAnswersExpanded = false;
let searchQuery = "";
const userMcqSelections = {}; // { "exam-1-q0": selectedIndex }

const lectureNav = document.getElementById("lectureNav");
const mainContent = document.getElementById("mainContent");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const viewAllBtn = document.getElementById("viewAllBtn");
const toggleAllAnswersBtn = document.getElementById("toggleAllAnswersBtn");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const modeLecturesBtn = document.getElementById("modeLecturesBtn");
const modeExamsBtn = document.getElementById("modeExamsBtn");
const sidebarHeading = document.getElementById("sidebarHeading");
const sidebarBadge = document.getElementById("sidebarBadge");
const backToTopBtn = document.getElementById("backToTopBtn");

function getSavedTheme() {
  try {
    return localStorage.getItem("ew2-theme");
  } catch (_) {
    return null;
  }
}

function saveTheme(val) {
  try {
    localStorage.setItem("ew2-theme", val);
  } catch (_) {
    // Ignore storage errors in restricted mobile WebViews
  }
}

// Theme initialization
if (getSavedTheme() === "dark") {
  document.body.classList.add("dark");
  themeIcon.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeIcon.textContent = isDark ? "☀️" : "🌙";
  saveTheme(isDark ? "dark" : "light");
});

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getSearchableText(lec) {
  const temp = document.createElement("div");
  temp.innerHTML = lec.sections.map((s) => `${s.heading} ${s.html}`).join(" ");
  return `${lec.shortTitle} ${lec.subtitle} ${lec.title} ${lec.file} ${lec.toc.join(" ")} ${temp.textContent}`.toLowerCase();
}

function getExamSearchableText(exam) {
  const temp = document.createElement("div");
  const chooseTxt = exam.choose.map((c) => `${c.q} ${c.options.join(" ")} ${c.why}`).join(" ");
  const rewriteTxt = exam.rewrite.map((r) => `${r.tag} ${r.prompt} ${r.answer} ${r.note}`).join(" ");
  temp.innerHTML = `${chooseTxt} ${rewriteTxt} ${exam.essay.prompt} ${exam.essay.title} ${exam.essay.paragraphs.join(" ")}`;
  return `${exam.shortTitle} ${exam.essayType} ${exam.focus} ${exam.title} ${exam.coverage.join(" ")} ${temp.textContent}`.toLowerCase();
}

function highlightMatches(container, query) {
  if (!query) return;
  const regex = new RegExp(`(${escapeRegExp(query)})`, "gi");
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (
      node.nodeValue.trim() &&
      node.parentElement &&
      !node.parentElement.closest("button, script, style")
    ) {
      nodes.push(node);
    }
  }
  nodes.forEach((node) => {
    regex.lastIndex = 0;
    if (regex.test(node.nodeValue)) {
      regex.lastIndex = 0;
      const span = document.createElement("span");
      span.innerHTML = escapeHtml(node.nodeValue).replace(regex, "<mark>$1</mark>");
      node.parentNode.replaceChild(span, node);
    }
  });
}

function updateModeUI() {
  const isLectures = currentMode === "lectures";
  modeLecturesBtn.classList.toggle("active", isLectures);
  modeLecturesBtn.setAttribute("aria-selected", String(isLectures));
  modeExamsBtn.classList.toggle("active", !isLectures);
  modeExamsBtn.setAttribute("aria-selected", String(!isLectures));

  if (isLectures) {
    sidebarHeading.textContent = "Lectures (8 Files)";
    sidebarBadge.textContent = "Note: Lec 7 missing";
    sidebarBadge.title = "Lecture-7.pdf was not present in the folder";
    searchInput.placeholder = "Search topics, signal words, rules...";
  } else {
    const count = typeof EXAM_MODELS !== "undefined" ? EXAM_MODELS.length : 0;
    sidebarHeading.textContent = `Exam Models (${count})`;
    sidebarBadge.textContent = "Choose • Rewrite • Essay";
    sidebarBadge.title = "8 full mock exam models covering Lectures 1–10";
    searchInput.placeholder = "Search exam questions, rules, essays...";
  }
  updateViewAllBtn();
}

function renderSidebar() {
  lectureNav.innerHTML = "";
  const q = searchQuery.trim().toLowerCase();

  if (currentMode === "lectures") {
    LECTURES.forEach((lec) => {
      const matches = !q || getSearchableText(lec).includes(q);
      const btn = document.createElement("button");
      btn.className = "nav-item" + (!viewAllMode && lec.id === activeLectureId ? " active" : "");
      btn.type = "button";
      if (!matches) btn.style.opacity = "0.45";
      btn.innerHTML = `
        <span class="nav-item-top">
          <span>${lec.shortTitle}</span>
          <span class="pill">${lec.pages}p</span>
        </span>
        <span class="nav-item-sub">${lec.subtitle}</span>
      `;
      btn.addEventListener("click", () => {
        viewAllMode = false;
        activeLectureId = lec.id;
        updateViewAllBtn();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      lectureNav.appendChild(btn);
    });
  } else if (typeof EXAM_MODELS !== "undefined") {
    EXAM_MODELS.forEach((exam) => {
      const matches = !q || getSearchableTextSafe(exam).includes(q);
      const btn = document.createElement("button");
      btn.className = "nav-item" + (!viewAllMode && exam.id === activeExamId ? " active" : "");
      btn.type = "button";
      if (!matches) btn.style.opacity = "0.45";
      const shortTag = exam.essayType.includes("Cause") ? "C&E" : "C&C";
      btn.innerHTML = `
        <span class="nav-item-top">
          <span>${exam.shortTitle}</span>
          <span class="pill">${shortTag}</span>
        </span>
        <span class="nav-item-sub">${exam.essayType}</span>
      `;
      btn.addEventListener("click", () => {
        viewAllMode = false;
        activeExamId = exam.id;
        updateViewAllBtn();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      lectureNav.appendChild(btn);
    });
  }
}

function getSearchableTextSafe(exam) {
  return getExamSearchableText(exam);
}

function updateViewAllBtn() {
  viewAllBtn.classList.toggle("active", viewAllMode);
  if (currentMode === "lectures") {
    viewAllBtn.textContent = viewAllMode ? "Viewing All Lectures" : "View All Lectures";
  } else {
    viewAllBtn.textContent = viewAllMode ? "Viewing All Models" : "View All Exam Models";
  }
}

function updateToggleAllAnswersBtn() {
  toggleAllAnswersBtn.classList.toggle("active", allAnswersExpanded);
  toggleAllAnswersBtn.textContent = allAnswersExpanded
    ? "Collapse All Solutions"
    : "Expand All Solutions";
}

function createLectureCard(lec, index, isSingleView) {
  const card = document.createElement("article");
  card.className = "lecture-card";

  const tocHtml = lec.toc.map((item) => `<span class="toc-tag">${item}</span>`).join("");
  const sectionsHtml = lec.sections
    .map(
      (sec) => `
      <section class="section-block">
        <h3>${sec.heading}</h3>
        ${sec.html}
      </section>
    `
    )
    .join("");

  let footerNavHtml = "";
  if (isSingleView) {
    const prevLec = index > 0 ? LECTURES[index - 1] : null;
    const nextLec = index < LECTURES.length - 1 ? LECTURES[index + 1] : null;
    footerNavHtml = `
      <div class="lecture-nav-footer">
        <button class="nav-step-btn" data-jump="${prevLec ? prevLec.id : ""}" ${prevLec ? "" : "disabled"}>
          &larr; ${prevLec ? prevLec.shortTitle : "Start"}
        </button>
        <button class="nav-step-btn" data-jump="${nextLec ? nextLec.id : ""}" ${nextLec ? "" : "disabled"}>
          ${nextLec ? nextLec.shortTitle : "End"} &rarr;
        </button>
      </div>
    `;
  }

  card.innerHTML = `
    <div class="lecture-header">
      <div>
        <div class="lecture-kicker">${lec.kicker}</div>
        <h2 class="lecture-title">${lec.title}</h2>
      </div>
      <div class="lecture-meta">
        <a class="file-link" href="${encodeURI(lec.file)}" target="_blank" rel="noopener" title="Open original PDF">
          📄 ${lec.file} (${lec.pages} slides)
        </a>
      </div>
    </div>
    <div class="toc-strip" aria-label="Lecture topics">${tocHtml}</div>
    ${sectionsHtml}
    ${footerNavHtml}
  `;

  card.querySelectorAll("table").forEach((tbl) => {
    const wrap = document.createElement("div");
    wrap.className = "table-scroll";
    tbl.parentNode.insertBefore(wrap, tbl);
    wrap.appendChild(tbl);
  });

  card.querySelectorAll(".toggle-ans-btn").forEach((btn) => {
    const box = btn.closest(".practice-box");
    const panel = box.querySelector(".answer-panel");
    if (allAnswersExpanded) {
      panel.removeAttribute("hidden");
      btn.textContent = btn.textContent.replace("Show", "Hide");
    }

    btn.addEventListener("click", () => {
      const isHidden = panel.hasAttribute("hidden");
      if (isHidden) {
        panel.removeAttribute("hidden");
        btn.textContent = btn.textContent.replace("Show", "Hide");
      } else {
        panel.setAttribute("hidden", "");
        btn.textContent = btn.textContent.replace("Hide", "Show");
      }
    });
  });

  card.querySelectorAll(".nav-step-btn[data-jump]").forEach((btn) => {
    const targetId = btn.getAttribute("data-jump");
    if (targetId) {
      btn.addEventListener("click", () => {
        activeLectureId = targetId;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  });

  if (searchQuery.trim()) {
    highlightMatches(card, searchQuery.trim());
  }

  return card;
}

function getExamScore(exam) {
  let correct = 0;
  let answered = 0;
  exam.choose.forEach((item, idx) => {
    const key = `${exam.id}-q${idx}`;
    if (key in userMcqSelections) {
      answered++;
      if (userMcqSelections[key] === item.answer) correct++;
    }
  });
  return { correct, answered, total: exam.choose.length };
}

function createExamCard(exam, index, isSingleView) {
  const card = document.createElement("article");
  card.className = "lecture-card";

  const coverageHtml = exam.coverage.map((c) => `<span class="toc-tag">${c}</span>`).join("");
  const letters = ["A", "B", "C", "D"];

  const mcqHtml = exam.choose
    .map((item, qIdx) => {
      const key = `${exam.id}-q${qIdx}`;
      const chosen = key in userMcqSelections ? userMcqSelections[key] : null;
      const showKey = allAnswersExpanded || chosen !== null;

      const optionsHtml = item.options
        .map((opt, optIdx) => {
          let cls = "mcq-opt";
          if (showKey) {
            if (optIdx === item.answer) cls += " correct";
            else if (chosen === optIdx && chosen !== item.answer) cls += " wrong";
          }
          return `<button type="button" class="${cls}" data-q="${qIdx}" data-opt="${optIdx}"><strong>${letters[optIdx]})</strong> ${opt}</button>`;
        })
        .join("");

      return `
        <div class="mcq-item" data-qidx="${qIdx}">
          <p class="mcq-q">${qIdx + 1}. ${item.q}</p>
          <div class="mcq-options">${optionsHtml}</div>
          <div class="mcq-feedback" ${showKey ? "" : "hidden"}>
            <strong>Answer: ${letters[item.answer]}</strong> — ${item.why}
          </div>
        </div>
      `;
    })
    .join("");

  const rewriteHtml = exam.rewrite
    .map(
      (rw, rIdx) => `
      <div class="rewrite-item practice-box">
        <div class="practice-header" style="margin-bottom:0.35rem;">
          <span><span class="rewrite-tag">${rw.tag}</span><strong>Rewrite #${rIdx + 1}</strong></span>
          <button class="toggle-ans-btn" type="button">${allAnswersExpanded ? "Hide Answer" : "Show Answer"}</button>
        </div>
        <p class="rewrite-prompt">${rw.prompt}</p>
        <div class="answer-panel" ${allAnswersExpanded ? "" : "hidden"}>
          <p style="margin:0 0 0.35rem;"><strong>Model Answer:</strong> ${rw.answer}</p>
          <p style="margin:0;"><small>${rw.note}</small></p>
        </div>
      </div>
    `
    )
    .join("");

  const essayParagraphsHtml = exam.essay.paragraphs.map((p) => `<p>${p}</p>`).join("");

  let footerNavHtml = "";
  if (isSingleView && typeof EXAM_MODELS !== "undefined") {
    const prevExam = index > 0 ? EXAM_MODELS[index - 1] : null;
    const nextExam = index < EXAM_MODELS.length - 1 ? EXAM_MODELS[index + 1] : null;
    footerNavHtml = `
      <div class="lecture-nav-footer">
        <button class="nav-step-btn" data-jump-exam="${prevExam ? prevExam.id : ""}" ${prevExam ? "" : "disabled"}>
          &larr; ${prevExam ? prevExam.shortTitle : "Start"}
        </button>
        <button class="nav-step-btn" data-jump-exam="${nextExam ? nextExam.id : ""}" ${nextExam ? "" : "disabled"}>
          ${nextExam ? nextExam.shortTitle : "End"} &rarr;
        </button>
      </div>
    `;
  }

  const score = getExamScore(exam);

  card.innerHTML = `
    <div class="lecture-header">
      <div>
        <div class="lecture-kicker">Mock Exam • Essay Type: ${exam.essayType}</div>
        <h2 class="lecture-title">${exam.title}</h2>
        <p class="subtitle" style="margin-top:0.35rem;">${exam.focus}</p>
      </div>
      <div class="lecture-meta">
        <span class="score-bar" data-score-bar>MCQ Score: ${score.correct} / ${score.total}</span>
      </div>
    </div>
    <div class="toc-strip" aria-label="Exam coverage">${coverageHtml}</div>

    <section class="section-block">
      <div class="practice-header">
        <h3 style="margin:0;">Part I: Choose the Correct Answer (10 Questions)</h3>
        <button class="toggle-ans-btn reveal-mcq-btn" type="button">${allAnswersExpanded ? "Hide All MCQ Keys" : "Show All MCQ Keys"}</button>
      </div>
      <p><small>Click any option to test yourself immediately, or reveal all keys at once.</small></p>
      <div class="mcq-list">${mcqHtml}</div>
    </section>

    <section class="section-block">
      <h3>Part II: Rewrite &amp; Correct (6 Questions)</h3>
      <div class="rewrite-list">${rewriteHtml}</div>
    </section>

    <section class="section-block">
      <h3>Part III: Essay Writing (${exam.essayType})</h3>
      <div class="callout">
        <p style="margin:0 0 0.45rem;"><strong>Prompt:</strong> ${exam.essay.prompt}</p>
        <p style="margin:0;"><small><strong>Recommended Outline:</strong> ${exam.essay.plan}</small></p>
      </div>
      <div class="practice-box">
        <div class="practice-header">
          <strong>Complete A+ Model Essay</strong>
          <button class="toggle-ans-btn" type="button">${allAnswersExpanded ? "Hide Model Essay" : "Show Model Essay"}</button>
        </div>
        <div class="answer-panel" ${allAnswersExpanded ? "" : "hidden"}>
          <div class="essay-paper">
            <h4>${exam.essay.title}</h4>
            ${essayParagraphsHtml}
          </div>
        </div>
      </div>
    </section>

    ${footerNavHtml}
  `;

  // Interactive MCQ clicks
  card.querySelectorAll(".mcq-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qIdx = Number(btn.getAttribute("data-q"));
      const optIdx = Number(btn.getAttribute("data-opt"));
      const key = `${exam.id}-q${qIdx}`;
      userMcqSelections[key] = optIdx;

      const mcqItem = btn.closest(".mcq-item");
      const correctIdx = exam.choose[qIdx].answer;
      mcqItem.querySelectorAll(".mcq-opt").forEach((o, idx) => {
        o.classList.remove("correct", "wrong");
        if (idx === correctIdx) o.classList.add("correct");
        else if (idx === optIdx && optIdx !== correctIdx) o.classList.add("wrong");
      });
      mcqItem.querySelector(".mcq-feedback").removeAttribute("hidden");

      const updated = getExamScore(exam);
      const scoreBar = card.querySelector("[data-score-bar]");
      if (scoreBar) scoreBar.textContent = `MCQ Score: ${updated.correct} / ${updated.total}`;
    });
  });

  // Reveal/Hide all MCQ keys inside this exam card
  const revealMcqBtn = card.querySelector(".reveal-mcq-btn");
  if (revealMcqBtn) {
    let mcqKeysShown = allAnswersExpanded;
    revealMcqBtn.addEventListener("click", () => {
      mcqKeysShown = !mcqKeysShown;
      revealMcqBtn.textContent = mcqKeysShown ? "Hide All MCQ Keys" : "Show All MCQ Keys";
      card.querySelectorAll(".mcq-item").forEach((mcqItem, qIdx) => {
        const key = `${exam.id}-q${qIdx}`;
        const chosen = key in userMcqSelections ? userMcqSelections[key] : null;
        const correctIdx = exam.choose[qIdx].answer;
        const feedback = mcqItem.querySelector(".mcq-feedback");
        const shouldShow = mcqKeysShown || chosen !== null;

        if (shouldShow) feedback.removeAttribute("hidden");
        else feedback.setAttribute("hidden", "");

        mcqItem.querySelectorAll(".mcq-opt").forEach((o, idx) => {
          o.classList.remove("correct", "wrong");
          if (shouldShow) {
            if (idx === correctIdx) o.classList.add("correct");
            else if (chosen === idx && chosen !== correctIdx) o.classList.add("wrong");
          }
        });
      });
    });
  }

  // Rewrite & Model Essay toggles
  card.querySelectorAll(".practice-box .toggle-ans-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const box = btn.closest(".practice-box");
      const panel = box.querySelector(".answer-panel");
      const isHidden = panel.hasAttribute("hidden");
      if (isHidden) {
        panel.removeAttribute("hidden");
        btn.textContent = btn.textContent.replace("Show", "Hide");
      } else {
        panel.setAttribute("hidden", "");
        btn.textContent = btn.textContent.replace("Hide", "Show");
      }
    });
  });

  // Prev / Next Exam buttons
  card.querySelectorAll(".nav-step-btn[data-jump-exam]").forEach((btn) => {
    const targetId = btn.getAttribute("data-jump-exam");
    if (targetId) {
      btn.addEventListener("click", () => {
        activeExamId = targetId;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  });

  if (searchQuery.trim()) {
    highlightMatches(card, searchQuery.trim());
  }

  return card;
}

function renderContent() {
  mainContent.innerHTML = "";
  const q = searchQuery.trim().toLowerCase();

  if (currentMode === "lectures") {
    let toRender;
    if (q) {
      toRender = LECTURES.filter((lec) => getSearchableText(lec).includes(q));
    } else if (viewAllMode) {
      toRender = LECTURES;
    } else {
      toRender = [LECTURES.find((l) => l.id === activeLectureId) || LECTURES[0]];
    }

    if (toRender.length === 0) {
      mainContent.innerHTML = `
        <div class="empty-state">
          <h3>No matching lecture notes found</h3>
          <p>Try searching for another term like <code>thesis</code>, <code>chain</code>, <code>block</code>, <code>whereas</code>, <code>despite</code>, or <code>sandwich</code>.</p>
        </div>
      `;
      return;
    }

    const isSingleView = !q && !viewAllMode;
    toRender.forEach((lec) => {
      const realIndex = LECTURES.findIndex((x) => x.id === lec.id);
      mainContent.appendChild(createLectureCard(lec, realIndex, isSingleView));
    });
  } else if (typeof EXAM_MODELS !== "undefined") {
    let toRender;
    if (q) {
      toRender = EXAM_MODELS.filter((ex) => getExamSearchableText(ex).includes(q));
    } else if (viewAllMode) {
      toRender = EXAM_MODELS;
    } else {
      toRender = [EXAM_MODELS.find((ex) => ex.id === activeExamId) || EXAM_MODELS[0]];
    }

    if (toRender.length === 0) {
      mainContent.innerHTML = `
        <div class="empty-state">
          <h3>No matching exam models found</h3>
          <p>Try searching for <code>Cause &amp; Effect</code>, <code>Compare &amp; Contrast</code>, <code>although</code>, or <code>due to</code>.</p>
        </div>
      `;
      return;
    }

    const isSingleView = !q && !viewAllMode;
    toRender.forEach((exam) => {
      const realIndex = EXAM_MODELS.findIndex((x) => x.id === exam.id);
      mainContent.appendChild(createExamCard(exam, realIndex, isSingleView));
    });
  }
}

function render() {
  updateModeUI();
  renderSidebar();
  renderContent();

  if (window.innerWidth <= 600) {
    const activePill = lectureNav.querySelector(".nav-item.active");
    if (activePill) {
      activePill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }
}

if (backToTopBtn) {
  window.addEventListener(
    "scroll",
    () => {
      backToTopBtn.hidden = window.scrollY < 300;
    },
    { passive: true }
  );
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Mode switches
modeLecturesBtn.addEventListener("click", () => {
  if (currentMode === "lectures") return;
  currentMode = "lectures";
  viewAllMode = false;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

modeExamsBtn.addEventListener("click", () => {
  if (currentMode === "exams") return;
  currentMode = "exams";
  viewAllMode = false;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Search events
searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  clearSearchBtn.hidden = !searchQuery;
  render();
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  clearSearchBtn.hidden = true;
  render();
  searchInput.focus();
});

viewAllBtn.addEventListener("click", () => {
  viewAllMode = !viewAllMode;
  searchQuery = "";
  searchInput.value = "";
  clearSearchBtn.hidden = true;
  updateViewAllBtn();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

toggleAllAnswersBtn.addEventListener("click", () => {
  allAnswersExpanded = !allAnswersExpanded;
  updateToggleAllAnswersBtn();
  renderContent();
});

render();
