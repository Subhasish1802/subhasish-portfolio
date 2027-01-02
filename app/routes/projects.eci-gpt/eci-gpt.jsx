import backgroundSprLarge from '~/assets/spr-background-large.jpg';
import backgroundSprPlaceholder from '~/assets/spr-background-placeholder.jpg';
import backgroundSpr from '~/assets/spr-background.jpg';
import eciScreen from '~/assets/eci-gpt-screen.jpg';
import { Footer } from '~/components/footer';
import { useTheme } from '~/components/theme-provider';
import {
  ProjectBackground,
  ProjectContainer,
  ProjectHeader,
  ProjectImage,
  ProjectSection,
  ProjectSectionColumns,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from '~/layouts/project';
import { baseMeta } from '~/utils/meta';
import { Suspense, lazy, useMemo } from 'react';

const Earth = lazy(() =>
  import('../projects.smart-sparrow/earth').then(m => ({ default: m.Earth }))
);
const EarthSection = lazy(() =>
  import('../projects.smart-sparrow/earth').then(m => ({ default: m.EarthSection }))
);

const title = 'ECI Knowledge Platform (ECI-GPT)';
const description =
  'Designed, built, and iterated end to end as sole developer — an enterprise hybrid RAG platform serving 20 Election Commission officials with source-cited answers under 5 seconds and a strict no-answer fallback.';
const roles = [
  'Sole End-to-End Developer',
  'Hybrid RAG (Chroma + SQLite FTS5)',
  'OCR & Semantic PDF Chunking',
  'Admin & Feedback Dashboard',
];

export const meta = () => {
  return baseMeta({ title, description, prefix: 'Projects' });
};

export const EciGpt = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <>
      <ProjectContainer>
        <ProjectBackground
          opacity={isDark ? 0.5 : 0.8}
          src={backgroundSpr}
          srcSet={`${backgroundSpr} 1080w, ${backgroundSprLarge} 2160w`}
          placeholder={backgroundSprPlaceholder}
        />
        <ProjectHeader title={title} description={description} roles={roles} />

        <ProjectSection padding="top">
          <ProjectSectionContent>
            <ProjectImage
              raised
              srcSet={`${eciScreen} 1280w`}
              placeholder={eciScreen}
              alt="ECI-GPT Hybrid RAG platform interface"
              sizes="100vw"
            />
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection>
          <ProjectTextRow>
            <ProjectSectionHeading>Scaling to 331,899 Searchable Units</ProjectSectionHeading>
            <ProjectSectionText>
              The core index spans 23,207 document versions (331,899 searchable units)
              across versioned releases. Queries combine Chroma dense vector search,
              SQLite FTS5 keyword search, cross-encoder reranking, and strict evidence
              selection—delivering sub-5-second cited responses for 4–6 concurrent
              queries with a no-answer fallback when evidence is insufficient.
            </ProjectSectionText>
          </ProjectTextRow>
        </ProjectSection>

        <ProjectSection>
          <ProjectSectionColumns>
            <ProjectTextRow>
              <ProjectSectionHeading>OCR, Vision &amp; Deduplication</ProjectSectionHeading>
              <ProjectSectionText>
                Engineered a resilient ingestion pipeline pairing digital text extraction
                with OCR/vision for scanned content, plus semantic chunking of 3–100+ page
                PDFs that preserves page references and table relationships. Deduplicated a
                35,830-file corpus down to 26,477 unique files, classified relevance, and
                layered in 2,163 official website/links records (28,745 searchable sections).
              </ProjectSectionText>
            </ProjectTextRow>
            <ProjectTextRow>
              <ProjectSectionHeading>Feedback Loop &amp; Zero-Downtime Releases</ProjectSectionHeading>
              <ProjectSectionText>
                Shipped a Helpful/Not-helpful feedback loop alongside an admin review
                dashboard featuring filters, review notes, and CSV export. Isolated
                versioned index releases ensured the live v2 production system remained
                completely undisturbed during corpus updates.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionColumns>
        </ProjectSection>

        <Suspense>
          <Earth
            position={useMemo(() => [0, 0, 0], [])}
            hideMeshes={useMemo(() => ['Atmosphere', 'EarthPartial', 'Chunk'], [])}
            labels={useMemo(
              () => [
                { position: [0.54, 0.22, 0.45], text: '331,899 Units', hidden: false },
                { position: [-0.42, 0.35, 0.52], text: 'Chroma + FTS5', hidden: false },
                { position: [0.15, -0.45, 0.62], text: '< 5s Latency', hidden: false },
              ],
              []
            )}
            scale={0.6}
          >
            <EarthSection
              scrim
              animations={useMemo(() => ['0:4'], [])}
              camera={useMemo(() => [0, 0, 2.2], [])}
            >
              <ProjectSection>
                <ProjectSectionContent>
                  <ProjectTextRow center>
                    <ProjectSectionHeading>
                      Production Reliability in Practice
                    </ProjectSectionHeading>
                    <ProjectSectionText>
                      Built, tuned, and operated end to end for 20 Election Commission
                      officials—unifying dense embeddings, exact keyword matching, and
                      human-in-the-loop quality telemetry.
                    </ProjectSectionText>
                  </ProjectTextRow>
                </ProjectSectionContent>
              </ProjectSection>
            </EarthSection>
          </Earth>
        </Suspense>
      </ProjectContainer>
      <Footer />
    </>
  );
};
