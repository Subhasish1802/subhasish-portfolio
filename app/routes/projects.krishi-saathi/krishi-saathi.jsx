import backgroundSprLarge from '~/assets/spr-background-large.jpg';
import backgroundSprPlaceholder from '~/assets/spr-background-placeholder.jpg';
import backgroundSpr from '~/assets/spr-background.jpg';
import krishiScreen from '~/assets/krishi-voice-screen.svg';
import aibuddyScreen from '~/assets/aibuddy-ev-screen.svg';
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

const title = 'Krishi Saathi & AI Buddy';
const description =
  'Multilingual governed agricultural decision-support (IBM CUGA + Telugu RAG) and a hands-free in-car EV conversational assistant (LangGraph ReAct + Parakeet ASR + Magpie TTS).';
const roles = [
  'IBM CUGA Hybrid Orchestration',
  'English / Telugu Grounded RAG',
  'Parakeet ASR & Magpie TTS',
  'Langfuse & Regression Checks',
];

export const meta = () => {
  return baseMeta({ title, description, prefix: 'Projects' });
};

export const KrishiSaathi = () => {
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
        <ProjectHeader
          title={title}
          description={description}
          url="https://github.com/cuga-project/cuga-agent/pull/492"
          linkLabel="View IBM CUGA PR #492"
          roles={roles}
        />

        <ProjectSection padding="top">
          <ProjectSectionContent>
            <ProjectTextRow>
              <ProjectSectionHeading>
                Krishi Saathi — Governed Multilingual Agricultural AI
              </ProjectSectionHeading>
              <ProjectSectionText>
                Built an English and Telugu text-and-voice decision-support backend
                spanning four specialist domains: live market prices, weather forecasts,
                soil services, and grounded agricultural knowledge. Integrated IBM CUGA as
                a hybrid orchestration layer—deterministic routing keeps focused questions
                fast, while policy-guided planning handles dependencies and multi-specialist
                synthesis using 12 policies and 5 typed tool contracts.
              </ProjectSectionText>
              <ProjectSectionText>
                Added Telugu-grounded RAG, prompt/tool/final-answer Langfuse traces,
                startup warming, /cuga/health, feature-flag rollback, ReAct fallback, and
                10 passing offline behavioral checks.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection>
          <ProjectSectionColumns>
            <ProjectImage
              raised
              srcSet={`${krishiScreen} 375w`}
              placeholder={krishiScreen}
              alt="Krishi Saathi multilingual voice AI screen"
              sizes="(max-width: 768px) 100vw, 400px"
            />
            <ProjectImage
              raised
              srcSet={`${aibuddyScreen} 375w`}
              placeholder={aibuddyScreen}
              alt="AI Buddy in-car EV conversational assistant screen"
              sizes="(max-width: 768px) 100vw, 400px"
            />
          </ProjectSectionColumns>
        </ProjectSection>

        <ProjectSection>
          <ProjectTextRow>
            <ProjectSectionHeading>
              AI Buddy — In-Car Conversational Assistant for EV
            </ProjectSectionHeading>
            <ProjectSectionText>
              Built a LangGraph ReAct agent unifying routing, multi-stop planning, EV
              charging discovery, persona shortcuts, and vehicle-manual Q&amp;A in one
              conversational flow—combining MapmyIndia route/traffic GeoJSON, ChromaDB
              retrieval, Parakeet ASR, and Magpie TTS for hands-free, voice-first cabin
              interaction.
            </ProjectSectionText>
          </ProjectTextRow>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </>
  );
};
