"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { popularCourses } from "@/content/home";
import styles from "./PopularCourses.module.css";

/**
 * "Our diplomas": light blue band with a featured diploma card and a list of
 * all diplomas. Hovering (or focusing) a row highlights it and shows that
 * diploma in the featured card.
 */
export function PopularCourses() {
  const { heading, text, allCourses, courses } = popularCourses;
  const [active, setActive] = useState(0);

  return (
    <section id="courses" className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.head}>
          <SectionHeading
            tone="light"
            eyebrow={popularCourses.eyebrow}
            before={heading.before}
            accent={heading.accent}
            className={styles.heading}
          />
          <p className={styles.text}>{text}</p>
        </div>

        <div className={styles.grid}>
          <div className={styles.featured}>
            {courses.map((course, i) => (
              <article
                key={course.title}
                className={`${styles.slide} ${i === active ? styles.on : ""}`}
                aria-hidden={i !== active}
              >
                <div className={styles.photo}>
                  <Image
                    src={course.image.src}
                    alt=""
                    width={course.image.width}
                    height={course.image.height}
                    sizes="(max-width: 900px) 92vw, 460px"
                    quality={85}
                    priority={false}
                  />
                </div>
                <div className={styles.body}>
                  <span className={styles.tag}>
                    {i === 0 ? popularCourses.featuredLabel : popularCourses.otherLabel}
                  </span>
                  <h3 className={styles.title}>{course.title}</h3>
                  <p className={styles.summary}>{course.summary}</p>
                  <div className={styles.foot}>
                    <span className={styles.duration}>{course.duration}</span>
                    <a
                      className={styles.button}
                      href={course.courseHref}
                      tabIndex={i === active ? 0 : -1}
                    >
                      {popularCourses.viewLabel} <ArrowRightIcon />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <ul className={styles.list}>
            {courses.map((course, i) => (
              <li key={course.title}>
                <a
                  href={course.courseHref}
                  className={`${styles.row} ${i === active ? styles.current : ""}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <Image
                    className={styles.thumb}
                    src={course.image.src}
                    alt=""
                    width={168}
                    height={168}
                    sizes="84px"
                  />
                  <span>
                    <span className={styles.rowTitle}>{course.title}</span>
                    <span className={styles.rowMeta}>{course.duration}</span>
                  </span>
                  <span className={styles.rowArrow}>
                    <ArrowRightIcon size={18} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className={styles.all}>
          <a href={allCourses.href}>
            {allCourses.label} <ArrowRightIcon size={15} />
          </a>
        </p>
      </Container>
    </section>
  );
}
