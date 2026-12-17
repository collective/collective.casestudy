import type { Organization } from './types';

/** The additional workflow of a provider: `created`, `listed`, `verified`. */
export const PROVIDER_WORKFLOW = 'provider_workflow';

/** The layout the backend reports for a provider whose listing is public. */
export const PROVIDER_VIEW = 'providerView';

/** The separator of a `workflow_states` value: `<workflow-id>|<state-id>`. */
export const WORKFLOW_STATE_SEPARATOR = '|';

/** A `workflow_states` value. */
export function formatWorkflowState(workflowId: string, stateId: string) {
  return `${workflowId}${WORKFLOW_STATE_SEPARATOR}${stateId}`;
}

/** Whether a provider is verified, from its `workflow_states`. */
export function isVerifiedProvider(
  content: Pick<Organization, 'workflow_states'> | null | undefined,
): boolean {
  return (content?.workflow_states ?? []).includes(
    formatWorkflowState(PROVIDER_WORKFLOW, 'verified'),
  );
}

/**
 * Whether an organization is shown as a provider: the backend reports the
 * `providerView` layout for a provider whose listing is public.
 */
export function isListedProvider(
  content: Pick<Organization, 'layout'> | null | undefined,
): boolean {
  return content?.layout === PROVIDER_VIEW;
}

/** Whether an organization takes part in at least one case study. */
export function hasCaseStudies(
  content: Pick<Organization, 'case_studies'> | null | undefined,
): boolean {
  const caseStudies = content?.case_studies;
  return (
    (caseStudies?.provided?.length ?? 0) > 0 ||
    (caseStudies?.received?.length ?? 0) > 0
  );
}
