type Props = {
  /** The numbered steps, in order: their number ("01") and title. */
  steps: { n: string; title: string }[];
};

/**
 * The step names along the foot of the pinned process section (desktop, with
 * motion on). The line above them fills as the steps pass, the step in focus
 * is marked, and pressing a name scrolls to that step. All of that is done by
 * <Motion>; without it the row is hidden and the steps read as a plain list.
 */
export function ProcessNav({ steps }: Props) {
  return (
    <nav className="prn" aria-label="Process steps">
      <div className="prl">
        <i />
      </div>
      <ol>
        {steps.map((st, i) => (
          <li key={st.n}>
            <button type="button" data-step-go={i}>
              <span className="lb">{st.n}</span>
              <span>{st.title}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
