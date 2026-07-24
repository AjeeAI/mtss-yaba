'use client';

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

        {/* Mission & Vision Grid */}
        <section className="grid md:grid-cols-2 gap-12">
          <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
            <h2 className="text-2xl font-bold text-admin-gold mb-4">Our Mission</h2>
            <ul className="space-y-4 text-gray-300 list-disc pl-5">
              <li>To raise total children (Spiritual, Morally and Academically) who will be confidently assured of a place in the society under the supervision of highly qualified teachers.</li>
              <li>To help every child maximize his/ her varying potentials and become confident individual.</li>
            </ul>
          </div>
          
          <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
            <h2 className="text-2xl font-bold text-admin-gold mb-4">Spiritual Development</h2>
            <p className="text-gray-300 leading-relaxed">
              The motive of this school is to lay a proper spiritual and educational foundation for all children irrespective of tribe, religion, language and colour. Laying a solid and sure spiritual foundation in the formative years of Nigerian children is our God-given commission. Our mandate is primarily to raise an end-time army for the Lord, through academic excellence and spiritual prowess, thus preparing God's heritage as a "battle axe" in the present raging cosmic war.
            </p>
          </div>
        </section>

        {/* Objectives & Staff */}
        <section className="space-y-8">
          <h2 className="text-3xl font-bold border-b border-white/20 pb-4">Aims and Objectives</h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-300">
            <ul className="space-y-3 list-disc pl-5">
              <li>To encourage social development through interactions with other children.</li>
              <li>To help each child discover and actualize God's plan for his/her life in His kingdom, his/her society and their world at large.</li>
              <li>To train the youth to be a well balanced and cultured individual.</li>
              <li>To train the boys and girls to develop a deep sense of honesty, integrity and industry.</li>
            </ul>
            <ul className="space-y-3 list-disc pl-5">
              <li>To give a sound all round basic education, which will enable youths cope effectively with the challenges of tertiary education.</li>
              <li>To instruct and train students for both junior and Senior Secondary School to enhance improvement of educational standard in the country and train boys and girls to become godly leaders.</li>
            </ul>
          </div>
          
          <div className="mt-12 bg-white/5 p-8 rounded-2xl">
            <h3 className="text-xl font-bold text-admin-gold mb-3">Our Staff</h3>
            <p className="text-gray-300 leading-relaxed">
              The Mountain Top Secondary School working team is an army of valiant born-again, Spirit filled men and women, carefully and prayerfully selected for their outstanding teaching experiences, administrative and skilled capabilities as well as their Christian lifestyles.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}