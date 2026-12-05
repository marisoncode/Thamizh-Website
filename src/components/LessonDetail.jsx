import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaArrowRight, FaClock, FaShieldAlt, FaUsers, FaCheckCircle } from 'react-icons/fa';
import { BsWhatsapp } from 'react-icons/bs';
import { LESSONS, buildLessonWhatsAppUrl } from '../data/lessons';

const LessonDetail = ({ lesson, onBack, onSelectLesson }) => {
  const otherLessons = LESSONS.filter((item) => item.slug !== lesson.slug);
  const whatsappUrl = buildLessonWhatsAppUrl(lesson.title);
  const packageGroups =
    lesson.slug === 'kayaking'
      ? [
          {
            id: 'mangrove',
            title: 'Mangrove Kayaking',
            packages: lesson.packages.filter((pkg) => pkg.category === 'mangrove'),
          },
          {
            id: 'sea',
            title: 'Sea Kayaking',
            packages: lesson.packages.filter((pkg) => pkg.category === 'sea'),
          },
        ]
      : [{ id: lesson.slug, title: null, packages: lesson.packages }];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Banner */}
      <section className="relative min-h-[58vh] bg-deepBlue flex items-end overflow-hidden pt-24 pb-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${lesson.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deepBlue via-deepBlue/75 to-deepBlue/40" />

        <div className="container mx-auto px-6 md:px-12 relative z-10 text-white">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-bold text-lightCyan hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 transition-all mb-8 cursor-pointer"
          >
            <FaArrowLeft aria-hidden="true" />
            Back to All Lessons
          </button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-turquoise mb-3">
              {lesson.subtitle}
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4">
              Discover {lesson.title}
            </h1>
            <span className="inline-flex items-center rounded-full border border-turquoise/50 bg-turquoise/15 px-4 py-2 text-sm font-bold text-lightCyan mb-4">
              For swimmers &amp; non-swimmers
            </span>
            <p className="text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed mb-8">
              {lesson.shortDescription}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-oceanBlue hover:bg-turquoise text-white font-bold px-8 py-3.5 rounded-full shadow-lg hover:scale-105 transition-all"
              >
                <BsWhatsapp className="text-xl" aria-hidden="true" />
                Book {lesson.title} via WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Packages & Pricing Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-deepBlue mb-3">
              {lesson.slug === 'kayaking' ? 'Kayaking Courses' : `${lesson.title} Classes`}
            </h2>
            <div className="w-24 h-1 bg-vibrantAccent mx-auto rounded-full" />
          </div>

          <div className="max-w-6xl mx-auto mb-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-3 rounded-2xl bg-deepBlue px-5 py-4 text-white shadow-lg">
                <FaUsers className="shrink-0 text-2xl text-turquoise" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-black uppercase tracking-wider text-turquoise">Swimmers &amp; non-swimmers</span>
                  <span className="text-sm font-bold">Tell us your comfort level</span>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 text-deepBlue shadow-lg border border-gray-100">
                <FaShieldAlt className="shrink-0 text-2xl text-oceanBlue" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-black uppercase tracking-wider text-oceanBlue">Safety briefing</span>
                  <span className="text-sm font-bold">Equipment, route &amp; conditions</span>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 text-deepBlue shadow-lg border border-gray-100">
                <FaCheckCircle className="shrink-0 text-2xl text-oceanBlue" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-black uppercase tracking-wider text-oceanBlue">Instructor guidance</span>
                  <span className="text-sm font-bold">Paced to your experience</span>
                </div>
              </div>
            </div>
            <p className="mt-4 text-center text-sm text-gray-600">
              Non-swimmers: please tell us before booking. Participation depends on the activity, water conditions, and instructor assessment.
            </p>
          </div>

          {packageGroups.map((group) => (
            <section key={group.id} className="mb-14 last:mb-0">
              {group.title && (
                <div className="max-w-6xl mx-auto mb-6">
                  <h3 className="text-2xl md:text-3xl font-extrabold text-deepBlue">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-gray-600">Choose a single- or double-seater kayak.</p>
                </div>
              )}
              <div
                className={`grid grid-cols-1 gap-8 mx-auto ${
                  group.packages.length === 1
                    ? 'md:grid-cols-1 max-w-md'
                    : group.packages.length === 3
                      ? 'md:grid-cols-2 lg:grid-cols-3 max-w-7xl'
                      : 'md:grid-cols-2 max-w-6xl'
                }`}
              >
                {group.packages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="relative overflow-hidden rounded-[2rem] bg-white shadow-xl border border-gray-100 flex flex-col h-full"
                >
                  {pkg.badge && (
                    <div className="absolute top-5 right-5 z-10 rounded-full bg-white/95 px-4 py-2 text-[11px] font-black tracking-[0.12em] text-deepBlue shadow-lg">
                      {pkg.badge}
                    </div>
                  )}

                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={`${pkg.name} in Puducherry`}
                      loading="lazy"
                      width={640}
                      height={288}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deepBlue/80 via-transparent to-black/10" />
                  </div>

                  <div className="p-7 md:p-8 flex-grow flex flex-col">
                    <h3 className="text-2xl md:text-3xl font-extrabold text-deepBlue mb-3 pr-16">
                      {pkg.name}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-5">{pkg.description}</p>

                    {pkg.goal && (
                      <div className="mb-5 rounded-2xl bg-lightCyan px-5 py-4">
                        <span className="block text-xs font-black uppercase tracking-widest text-oceanBlue mb-1">
                          Course goal
                        </span>
                        <p className="font-bold text-deepBlue">{pkg.goal}</p>
                      </div>
                    )}

                    {(pkg.duration || pkg.format || pkg.level) && (
                      <div className={`grid grid-cols-1 ${
                        pkg.format || pkg.level ? 'sm:grid-cols-2' : ''
                      } gap-3 mb-5`}>
                        {pkg.duration && (
                          <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
                            <FaClock className="text-oceanBlue" aria-hidden="true" />
                            <div>
                              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">Duration</span>
                              <span className="font-bold text-gray-800">{pkg.duration}</span>
                            </div>
                          </div>
                        )}
                        {(pkg.format || pkg.level) && (
                          <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
                            {pkg.format?.includes('instructor') ? (
                              <FaUsers className="text-oceanBlue" aria-hidden="true" />
                            ) : (
                              <FaShieldAlt className="text-oceanBlue" aria-hidden="true" />
                            )}
                            <div>
                              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                                {pkg.level ? 'Level' : 'Format'}
                              </span>
                              <span className="font-bold text-gray-800">{pkg.level || pkg.format}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {pkg.slotRequirement && (
                      <div className="mb-5 rounded-xl border border-oceanBlue/10 bg-lightCyan/60 px-4 py-3">
                        <span className="text-sm font-bold text-deepBlue">{pkg.slotRequirement}</span>
                      </div>
                    )}

                    {pkg.bestFor && (
                      <div className="mb-5 rounded-xl border border-oceanBlue/10 bg-lightCyan/60 px-4 py-3">
                        <span className="block text-[10px] font-black uppercase tracking-widest text-oceanBlue mb-1">
                          Best for
                        </span>
                        <p className="text-sm font-medium text-deepBlue">{pkg.bestFor}</p>
                      </div>
                    )}

                    {pkg.includes && (
                      <div className="mb-7">
                        <h4 className="text-sm font-black uppercase tracking-widest text-deepBlue mb-3">
                          {pkg.includesTitle || (pkg.goal ? 'Skills covered' : 'What is included')}
                        </h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                          {pkg.includes.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                              <FaCheckCircle className="mt-0.5 shrink-0 text-turquoise" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {pkg.price && (
                      <div className="mt-auto flex items-end justify-between gap-4 border-t border-gray-100 pt-5">
                      <div>
                        <span className="block text-xs font-bold uppercase tracking-wider text-gray-400">
                          {lesson.slug === 'kayaking' ? 'Price' : 'Course price'}
                        </span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl md:text-4xl font-black text-oceanBlue">₹{pkg.price}</span>
                          <span className="text-sm font-bold text-gray-500">{pkg.priceLabel}</span>
                        </div>
                      </div>
                      </div>
                    )}
                  </div>
                </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      {/* Explore Other Lessons */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-deepBlue mb-3">
              Explore Other Lessons
            </h2>
            <div className="w-20 h-1 bg-vibrantAccent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {otherLessons.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => onSelectLesson(item.slug)}
                className="group bg-gray-50 hover:bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl border-2 border-transparent hover:border-turquoise transition-all duration-300 flex items-center gap-5 p-4 text-left cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  width={120}
                  height={120}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover flex-shrink-0 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="flex-grow">
                  <span className="text-xs font-bold uppercase tracking-wide text-oceanBlue">
                    {item.subtitle}
                  </span>
                  <h3 className="text-xl font-bold text-deepBlue mt-0.5 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {item.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-oceanBlue group-hover:text-deepBlue mt-2">
                    View Details
                    <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LessonDetail;
