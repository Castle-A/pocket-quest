/** Says that the app is still being made, and names the author of the watch photo as its license asks. */
export function DesignNote({ note, photo, className = "" }: { note: string; photo: string; className?: string }) {
  return (
    <p className={`text-ink/70 ${className}`}>
      {note}
      <span className="on-android">
        {" "}
        {photo}{" "}
        <a className="link" href="https://commons.wikimedia.org/wiki/File:Galaxy_Watch.jpg">Ka Kit Pang</a>,{" "}
        <a className="link" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
      </span>
    </p>
  );
}
