import { best, roles, skills } from "@/data/worked-example";

/** The bigger the square, the stronger the skill. Orange fills the gap that is most worth closing. */
export default function SkillsDrawing() {
  return (
    <div className="font-display">
      <table className="w-full table-fixed border-collapse">
        <thead>
          <tr>
            <th className="w-20 sm:w-36">
              <span className="sr-only">Role</span>
            </th>
            {skills.map((s) => (
              <th key={s} className="pb-2 text-center text-[0.6875rem] tracking-tight font-semibold sm:text-sm">
                {s}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {roles.map((role) => (
            <tr key={role.name} className="border-t border-stone">
              <th scope="row" className="pr-2 text-left text-sm font-semibold leading-tight sm:text-base">
                {role.name}
              </th>
              {role.levels.map((level, i) => {
                const isBest = role.name === best.role && skills[i] === best.skill;
                return (
                  <td key={skills[i]} className="p-1">
                    <span
                      className={`mx-auto flex aspect-square w-full max-w-16 items-center justify-center ${isBest ? "bg-orange" : ""}`}
                    >
                      <span aria-hidden="true" className="bg-ink" style={{ width: `${level * 24}%`, height: `${level * 24}%` }} />
                    </span>
                    <span className="sr-only">level {level} of 4</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 border-t border-stone pt-4 text-sm text-quiet">
        Bigger squares are stronger skills. Orange is the gap that is most worth closing.
      </p>
    </div>
  );
}
