import type { Metadata } from 'next';
import FacultySection from '@/components/FacultySection';

export const metadata: Metadata = {
  title: 'About Us | Mountain Top Secondary School',
  description: 'Learn about Mountain Top Secondary School, our divine vision, Christian foundation, mission, spiritual development, academic leadership, and faculty.',
};

export default function AboutPage() {
  return (
    <div className="py-24 bg-admin-primary text-white">
      <div className="max-w-5xl mx-auto px-6 space-y-20">
        
        {/* Header Section */}
        <section className="text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold">About Mountain Top Secondary School</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            The vision for the school was divinely received and we have not looked back since its inception. As a Christian Mission School, God is the founder/proprietor, ably represented by Dr and Mrs. D.K. Olukoya who double as the General Overseer of Mountain of Fire and Miracles Ministries.
          </p>
        </section>

        {/* Our School History */}
        <section id="history" className="scroll-mt-28 space-y-10">
          <div className="space-y-5">
            <h2 className="text-3xl font-bold border-b border-white/20 pb-4">Our School History</h2>
            <p className="text-gray-300 leading-relaxed">
              Mountain Top Secondary School was founded on the vision given to our Proprietor, Dr. D. K. Olukoya, the General Overseer of Mountain of Fire and Miracles Ministries (Worldwide).
            </p>
            <p className="text-gray-300 leading-relaxed">
              The school commenced on <span className="text-white font-semibold">September 17, 2007</span>, at 44 Montgomery Street, Yaba, on the third floor of the Nursery and Primary School building. It began with <span className="text-white font-semibold">34 pioneer students</span> admitted into the Junior Secondary School under the leadership of our Pioneer Principal, Mrs. Hannah N. Alalade, and guided by our Board of Governors, chaired by Mrs. M. R. A. Adeleke.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Board of Governors */}
            <div className="bg-white/5 p-7 rounded-2xl border border-white/10">
              <h3 className="text-lg font-bold text-admin-gold mb-4">Board of Governors</h3>
              <ul className="space-y-3 text-sm">
                {[
                  ['Mrs. M. R. A. Adeleke', 'Chairperson'],
                  ['Pastor Solomon Akinade', 'Member'],
                  ['Mrs. Tola M. Oshungbokun', 'Member'],
                  ['Mrs. Hannah N. Alalade', 'Secretary'],
                ].map(([name, role]) => (
                  <li key={name} className="flex flex-col">
                    <span className="text-white font-semibold">{name}</span>
                    <span className="text-gray-400 text-xs">{role}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pioneering Teachers */}
            <div className="bg-white/5 p-7 rounded-2xl border border-white/10">
              <h3 className="text-lg font-bold text-admin-gold mb-4">Pioneering Teachers</h3>
              <ul className="space-y-3 text-sm">
                {[
                  ['Mr. Isaac Ajayi', 'Mathematics, Integrated Science, Introductory Technology, and Agricultural Science'],
                  ['Mrs. Enendu N. C.', 'English and Literature'],
                  ['Miss Mobolaji Bello', 'Social Studies and Christian Religious Knowledge (CRK)'],
                  ['Miss Olaore Christianah Kehinde', 'Computer Studies'],
                  ['Miss Olayode Comfort', 'Business Studies'],
                ].map(([name, subjects]) => (
                  <li key={name} className="flex flex-col">
                    <span className="text-white font-semibold">{name}</span>
                    <span className="text-gray-400 text-xs leading-relaxed">{subjects}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Supporting Teachers */}
            <div className="bg-white/5 p-7 rounded-2xl border border-white/10">
              <h3 className="text-lg font-bold text-admin-gold mb-1">Supporting Teachers</h3>
              <p className="text-xs text-gray-400 mb-4">From the Primary Section</p>
              <ul className="space-y-3 text-sm">
                {[
                  ['Mrs. Ojo D. I.', 'Yoruba'],
                  ['Mr. Onishakin', 'Music'],
                  ['Mr. Maglow', 'French'],
                  ['Mr. S. Icloghor', 'Oral English'],
                  ['Mrs. R. Anyadiegwu', 'Fine Art'],
                ].map(([name, subject]) => (
                  <li key={name} className="flex flex-col">
                    <span className="text-white font-semibold">{name}</span>
                    <span className="text-gray-400 text-xs">{subject}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="text-gray-300 leading-relaxed">
            What started small with a team of dedicated pioneering teachers has grown into a school committed to godliness, discipline, and academic excellence. A major milestone was recorded in <span className="text-white font-semibold">2014</span>, when the school presented its first candidates for the West African Senior School Certificate Examination (WASSCE).
          </p>
        </section>

        {/* Vision & Mission Grid */}
        <section className="grid md:grid-cols-2 gap-12">
          {/* Vision */}
          <div className="bg-white/5 p-8 rounded-2xl border border-white/10 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold text-admin-gold mb-4">Our Vision</h2>
              <p className="text-gray-300 leading-relaxed">
                To raise children (Spiritually, Morally and Academically) who will be confidently assured of a place in the society under the supervision of highly qualified teachers; Teachers who are well committed to the development, education, discipline, spiritual and moral instructions of students.
              </p>
            </div>
          </div>
          
          {/* Mission */}
          <div className="bg-white/5 p-8 rounded-2xl border border-white/10 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold text-admin-gold mb-4">Our Mission</h2>
              <ul className="space-y-3 text-gray-300 list-disc pl-5 leading-relaxed">
                <li>To be the best Educational Institution which will help each child discover and actualize God&apos;s plan for his/her life in order to be a well balanced and cultured individual in his/her society and the world at large.</li>
                <li>To train boys and girls to develop a deep sense of honesty, Integrity and industry.</li>
                <li>To Enhance improvement of educational standard in the country and train boys and girls to become Godly leaders.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Spiritual Development */}
        <section className="bg-white/5 p-8 rounded-2xl border border-white/10">
          <h2 className="text-2xl font-bold text-admin-gold mb-4">Spiritual Development</h2>
          <p className="text-gray-300 leading-relaxed">
            The motive of this school is to lay a proper spiritual and educational foundation for all children irrespective of tribe, religion, language and colour. Laying a solid and sure spiritual foundation in the formative years of Nigerian children is our God-given commission. Our mandate is primarily to raise an end-time army for the Lord, through academic excellence and spiritual prowess, thus preparing God&apos;s heritage as a &ldquo;battle axe&rdquo; in the present raging cosmic war.
          </p>
        </section>

        {/* Objectives */}
        <section className="space-y-8">
          <h2 className="text-3xl font-bold border-b border-white/20 pb-4">Aims and Objectives</h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-300">
            <ul className="space-y-3 list-disc pl-5">
              <li>To encourage social development through interactions with other children.</li>
              <li>To help each child discover and actualize God&apos;s plan for his/her life in His kingdom, his/her society and their world at large.</li>
              <li>To train the youth to be a well balanced and cultured individual.</li>
              <li>To train the boys and girls to develop a deep sense of honesty, integrity and industry.</li>
            </ul>
            <ul className="space-y-3 list-disc pl-5">
              <li>To give a sound all round basic education, which will enable youths cope effectively with the challenges of tertiary education.</li>
              <li>To instruct and train students for both junior and Senior Secondary School to enhance improvement of educational standard in the country and train boys and girls to become godly leaders.</li>
            </ul>
          </div>
        </section>
      </div>

      {/* Dedicated Faculty Section (Departments & Staff Directory) */}
      <div className="my-16">
        <FacultySection />
      </div>

      <div className="max-w-5xl mx-auto px-6 space-y-20">
        {/* Our Family of Schools (Sister Campuses Showcase) */}
        <section id="our-campuses" className="space-y-10 pt-10 border-t border-white/20">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] text-admin-gold font-bold">
              Institutional Network
            </span>
            <h2 className="text-3xl md:text-4xl font-bold">Our Family of Schools</h2>
            <p className="text-gray-300 leading-relaxed">
              Under the visionary commission given to Dr. and Mrs. D.K. Olukoya through the Mountain of Fire & Miracles Ministries, Mountain Top Schools operates three purpose-built campuses across Lagos and Ogun State, each tailored to specific developmental stages:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* 1. Onike Secondary */}
            <div className="bg-white/5 p-7 rounded-2xl border border-admin-gold/30 hover:border-admin-gold transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 bg-admin-gold/15 text-admin-gold text-xs font-bold rounded-full mb-3">
                  Main Campus • Day Secondary
                </span>
                <h3 className="text-xl font-bold text-white mb-2">Mountain Top Secondary School</h3>
                <p className="text-xs text-[#D4AF37] font-semibold mb-3">Onike, Yaba (Lagos State)</p>
                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  The flagship secondary day school delivering academic excellence, Cisco Networking Academy certification, and rigorous preparation for WAEC, NECO, and JAMB with top national honors.
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 text-xs text-gray-400 space-y-1">
                <p className="font-semibold text-white">Levels: JSS 1 - SSS 3 (Day)</p>
                <p>2, Olanrewaju Adeniyi Close, Onike, Yaba</p>
                <p className="text-[#D4AF37]">Email: mountaintopiwaya@gmail.com</p>
              </div>
            </div>

            {/* 2. Prayer City Campus */}
            <div className="bg-white/5 p-7 rounded-2xl border border-white/10 hover:border-admin-gold transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 bg-emerald-500/15 text-emerald-300 text-xs font-bold rounded-full mb-3">
                  Sister Campus • Nursery &amp; Primary
                </span>
                <h3 className="text-xl font-bold text-white mb-2">Mountain Top Nursery &amp; Primary School</h3>
                <p className="text-xs text-emerald-400 font-semibold mb-3">Prayer City, Ibafo</p>
                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  A serene, spiritually enriched early learning environment along the Lagos-Ibadan expressway providing solid Christian values, disciplined habit-training, and early educational foundations.
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 text-xs text-gray-400 space-y-1">
                <p className="font-semibold text-white">Levels: Creche, Nursery &amp; Primary</p>
                <p>Kilometer 12, Lagos-Ibadan Expressway, Ibafo</p>
                <p className="text-emerald-300 font-medium">Tel: 07031348090, 07012638125</p>
              </div>
            </div>

            {/* 3. Akoka Nursery & Primary */}
            <div className="bg-white/5 p-7 rounded-2xl border border-white/10 hover:border-admin-gold transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 bg-sky-500/15 text-sky-300 text-xs font-bold rounded-full mb-3">
                  Sister Campus • Nursery &amp; Primary
                </span>
                <h3 className="text-xl font-bold text-white mb-2">Mountain Top Nursery &amp; Primary School</h3>
                <p className="text-xs text-sky-400 font-semibold mb-3">Akoka, Lagos</p>
                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  The foundational bedrock laying early spiritual, moral, and literacy foundations with Jolly Phonics, STEAM curiosity, and sterling common entrance placements.
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 text-xs text-gray-400 space-y-1">
                <p className="font-semibold text-white">Levels: Creche, Nursery &amp; Basic 1 - 6</p>
                <p>97/99, St. Finbarrs Road, Akoka</p>
                <p className="text-sky-300 font-medium">Tel: 08182610827, 07084474052</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}