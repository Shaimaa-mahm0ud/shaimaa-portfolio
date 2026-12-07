import styles from "./ProjectVisual.module.css";

export default function ProjectVisual({ flow }: { flow: [string, string, string] }) {
  return (
    <div className={styles.visual} role="img" aria-label={`Stack diagram: ${flow.join(", then ")}.`}>
      <ol aria-hidden="true">
        {flow.map((node) => (
          <li key={node}>{node}</li>
        ))}
      </ol>
      <span aria-hidden="true">Stack diagram.</span>
    </div>
  );
}
