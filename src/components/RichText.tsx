import { TextSpan } from '../types/quiz';

interface RichTextProps {
  runs: TextSpan[];
  className?: string;
}

export function RichText({ runs, className }: RichTextProps) {
  return (
    <span className={className}>
      {runs.map((run, idx) => {
        if (run.superscript) {
          return (
            <sup
              key={idx}
              className="indent-0 mr-1 inline-flex h-[1.25em] min-w-[1.25em] items-center justify-center rounded bg-sky-500/18 px-1 align-super font-mono-num text-[0.68em] font-semibold leading-none text-sky-300"
            >
              {run.text}
            </sup>
          );
        }

        let content: React.ReactNode = run.text;
        if (run.underline) {
          content = <u className="decoration-sky-400 underline-offset-4">{content}</u>;
        }
        if (run.italic) {
          content = <em className="italic">{content}</em>;
        }
        if (run.bold) {
          content = (
            <strong className="font-semibold text-amber-200">{content}</strong>
          );
        }
        return <span key={idx}>{content}</span>;
      })}
    </span>
  );
}
