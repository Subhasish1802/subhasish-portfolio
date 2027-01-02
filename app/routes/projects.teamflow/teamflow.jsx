import backgroundSprLarge from '~/assets/spr-background-large.jpg';
import backgroundSprPlaceholder from '~/assets/spr-background-placeholder.jpg';
import backgroundSpr from '~/assets/spr-background.jpg';
import teamflowScreen from '~/assets/teamflow-screen.jpg';
import { Button } from '~/components/button';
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

const title = 'TeamFlow — AI Team & Project Workspace';
const description =
  'A full-stack multi-tenant team and project management workspace featuring password-protected onboarding, an isolated in-memory Portfolio Demo Sandbox alongside live Neon DB persistence, 6-role RBAC simulation, and real-time delivery analytics.';
const roles = [
  'Full-Stack Architecture',
  'RBAC & Demo Sandbox Engine',
  'Workspace Analytics & Audit Log',
  'AI Assistant & ⌘K Command Search',
];

export const meta = () => {
  return baseMeta({ title, description, prefix: 'Projects' });
};

export const TeamFlow = () => {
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
          url="https://teamflow-ai-navy.vercel.app/"
          linkLabel="Visit TeamFlow Live"
          roles={roles}
        />

        <ProjectSection padding="top">
          <ProjectSectionContent>
            <ProjectImage
              raised
              srcSet={`${teamflowScreen} 1440w`}
              placeholder={teamflowScreen}
              alt="TeamFlow Workspace Overview dashboard"
              sizes="100vw"
            />
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection>
          <ProjectTextRow>
            <ProjectSectionHeading>
              Dual-Mode Persistence: Live Neon DB &amp; Isolated Demo Sandbox
            </ProjectSectionHeading>
            <ProjectSectionText>
              TeamFlow supports real password-protected workspace onboarding backed by a
              live Neon PostgreSQL database—while offering a one-click &ldquo;Try isolated
              portfolio demo&rdquo; mode. In Demo Sandbox, every mutation (creating teams,
              reopening tasks, switching roles) runs purely in-memory so visitors can
              explore the full product safely without touching production data.
            </ProjectSectionText>
          </ProjectTextRow>
        </ProjectSection>

        <ProjectSection>
          <ProjectSectionColumns>
            <ProjectTextRow>
              <ProjectSectionHeading>
                6-Role RBAC &amp; Live Scope Simulator
              </ProjectSectionHeading>
              <ProjectSectionText>
                Includes a live Preview Role Scope switcher in the sidebar allowing instant
                switching across Active Users and 6 permission levels: Owner, Admin,
                Manager, Team Lead, Member, and Viewer—dynamically gating actions across
                Teams, Projects, People &amp; Roles, Automations, and Workspace Admin.
              </ProjectSectionText>
            </ProjectTextRow>
            <ProjectTextRow>
              <ProjectSectionHeading>
                Delivery, Workload &amp; Audit Analytics
              </ProjectSectionHeading>
              <ProjectSectionText>
                The Workspace Overview aggregates live KPIs (Teams, Projects, Open Tasks,
                People), Delivery Progress breakdowns (Done, In Review, In Progress, To Do,
                Blocked, and Priority splits), Team Workload vs. Capacity hours per member,
                Calendar &amp; Leave, and a chronological Audit Log.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionColumns>
        </ProjectSection>

        <ProjectSection>
          <ProjectTextRow center>
            <ProjectSectionHeading>
              Command Search (⌘K) &amp; Integrated Assistant
            </ProjectSectionHeading>
            <ProjectSectionText>
              Built-in ⌘K global search lets users jump across teams, projects (PRJ-101,
              PRJ-102), and tasks (TSK-201, TSK-202) from the keyboard, paired with an
              integrated workspace Assistant, light/dark theme toggle, and notifications.
            </ProjectSectionText>
            <div style={{ marginTop: '24px' }}>
              <Button
                iconHoverShift
                href="https://teamflow-ai-navy.vercel.app/"
                icon="arrow-right"
              >
                Visit Live TeamFlow App
              </Button>
            </div>
          </ProjectTextRow>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </>
  );
};
