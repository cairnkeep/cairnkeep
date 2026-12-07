#!/usr/bin/env bash
set -euo pipefail

CAIRN_ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
harnesses=$(node "$CAIRN_ROOT/scripts/harness-registry.mjs" ids)
shell=${1:-}

case "$shell" in
  bash)
    sed "s/__CAIRN_HARNESSES__/$harnesses/g" <<'EOF'
_cairn_complete() {
  local current previous commands
  COMPREPLY=()
  current=${COMP_WORDS[COMP_CWORD]}
  previous=${COMP_WORDS[COMP_CWORD-1]:-}
  commands="bootstrap setup memory-server memory-context sync sync-pi sync-kimi sync-omp doctor security team trajectory artifact evidence playbook capabilities mcp-tools pack proposals notes eval skill graph memory audit-timer uninstall completion version help wiki-evidence continuation"
  if (( COMP_CWORD == 1 )); then
    COMPREPLY=( $(compgen -W "$commands" -- "$current") )
    return
  fi
  case "${COMP_WORDS[1]}" in
    bootstrap) COMPREPLY=( $(compgen -W "--untracked" -- "$current") ) ;;
    setup) COMPREPLY=( $(compgen -W "--git --harness --memory --policy --yes --json init existing none __CAIRN_HARNESSES__ local" -- "$current") ) ;;
    sync) COMPREPLY=( $(compgen -W "--apply --live-root" -- "$current") ) ;;
    sync-pi) COMPREPLY=( $(compgen -W "--apply --live-root" -- "$current") ) ;;
    sync-kimi) COMPREPLY=( $(compgen -W "--apply --live-root" -- "$current") ) ;;
    sync-omp) COMPREPLY=( $(compgen -W "--apply --live-root" -- "$current") ) ;;
    doctor) COMPREPLY=( $(compgen -W "--repair --remote --search --scope --project-id --timeout-ms --json" -- "$current") ) ;;
    security) COMPREPLY=( $(compgen -W "doctor --project --json" -- "$current") ) ;;
    team) COMPREPLY=( $(compgen -W "connect disconnect init project member credential create set remove issue revoke serve mcp list read search history propose proposals proposal-show review audit audit-export audit-verify audit-archive doctor backup restore memory-delete --backup --previous --page-size --cursor --read-only --organization --data --project --roles --class --expires-at --output --input --confirm --port --key --query --proposal --decision --revision --project-root --connection --client --url --token-file --harness --access --apply --yes" -- "$current") ) ;;
    trajectory)
      case "${COMP_WORDS[2]:-}" in
        search) COMPREPLY=( $(compgen -W "--project --session --kind --since --until --limit --max-bytes --json" -- "$current") ) ;;
        read) COMPREPLY=( $(compgen -W "--project --around --radius --expect-digest --max-bytes --json" -- "$current") ) ;;
        *) COMPREPLY=( $(compgen -W "list show prune search read --json --dry-run" -- "$current") ) ;;
      esac
      ;;
    artifact) COMPREPLY=( $(compgen -W "list show delete prune --kind --session --json --dry-run --include-protected" -- "$current") ) ;;
    evidence) COMPREPLY=( $(compgen -W "list show delete prune doctor --status --json --dry-run --repair" -- "$current") ) ;;
    playbook) COMPREPLY=( $(compgen -W "list status init set enable disable reset check record receipts instructions doctor minimal balanced strict must should may off start finish install remove context.recall context.explore work.plan verify.tests review.repository review.security docs.update learning.capture --project --json --enforce --complexity --familiarity --risk --public-change --changed --change-type --completed --skipped --failed --actor --actor-kind --session --policy --decision --event --action --outcome --reason" -- "$current") ) ;;
    capabilities)
      case "${COMP_WORDS[2]:-}" in
        enable|disable)
          if (( COMP_CWORD == 3 )); then
            COMPREPLY=( $(compgen -W "memory.write memory.search notes.distill wiki graph security.audit route.check context.explore" -- "$current") )
          else
            COMPREPLY=( $(compgen -W "--json" -- "$current") )
          fi
          ;;
        reset)
          if (( COMP_CWORD == 3 )); then
            COMPREPLY=( $(compgen -W "memory.write memory.search notes.distill wiki graph security.audit route.check context.explore --all" -- "$current") )
          else
            COMPREPLY=( $(compgen -W "--json" -- "$current") )
          fi
          ;;
        logging)
          if (( COMP_CWORD == 3 )); then
            COMPREPLY=( $(compgen -W "enable disable reset" -- "$current") )
          else
            COMPREPLY=( $(compgen -W "--json" -- "$current") )
          fi
          ;;
        list|status) COMPREPLY=( $(compgen -W "--json" -- "$current") ) ;;
        *) COMPREPLY=( $(compgen -W "list status enable disable reset logging" -- "$current") ) ;;
      esac
      ;;
    mcp-tools) COMPREPLY=( $(compgen -W "list status set reset full read-only custom --tool --project --json" -- "$current") ) ;;
    pack) COMPREPLY=( $(compgen -W "init lock validate install import-okf validate-okf export-okf list show remove enable disable update skills approve-skill revoke-skill doctor --id --version --title --description --license --ref --project --project-id --output --file --note --check --apply --confirm --repair --json" -- "$current") ) ;;
    proposals) COMPREPLY=( $(compgen -W "create list show apply doctor consolidate --input --session --scope --model --category --project --json" -- "$current") ) ;;
    wiki-evidence) COMPREPLY=( $(compgen -W "plan apply check --input --confirm --project --json" -- "$current") ) ;;
    continuation) COMPREPLY=( $(compgen -W "create show --input --max-bytes --project --json" -- "$current") ) ;;
    notes) COMPREPLY=( $(compgen -W "distill search-error promote doctor --project --session --all-projects --para-root --text --component --with --confirm --repair --json" -- "$current") ) ;;
    eval)
      case "${COMP_WORDS[2]:-}" in
        validate) COMPREPLY=( $(compgen -W "--task-set --adapter --output --repetitions --seed --json" -- "$current") ) ;;
        run) COMPREPLY=( $(compgen -W "--task-set --adapter --output --repetitions --seed --yes --json" -- "$current") ) ;;
        ablate) COMPREPLY=( $(compgen -W "--disable --task-set --adapter --output --repetitions --seed --yes --json memory.write memory.search notes.distill wiki graph security.audit route.check context.explore" -- "$current") ) ;;
        report) COMPREPLY=( $(compgen -W "--experiment --json" -- "$current") ) ;;
        prune) COMPREPLY=( $(compgen -W "--older-than-days --dry-run --json" -- "$current") ) ;;
        delete) COMPREPLY=( $(compgen -W "--experiment --dry-run --json" -- "$current") ) ;;
        protocol) COMPREPLY=( $(compgen -W "--trajectory --codex-jsonl --capture-authorized --json" -- "$current") ) ;;
        *) COMPREPLY=( $(compgen -W "validate run ablate report prune delete protocol" -- "$current") ) ;;
      esac
      ;;
    skill) COMPREPLY=( $(compgen -W "harvest list show review propose evaluate apply rollback --project --minimum-occurrences --kind --id --candidate --approve --target --adapter --edit-budget --proposal --exploration-task-set --confirmation-task-set --output --repetitions --seed --minimum-improvement --evaluation --application --confirm --yes --json" -- "$current") ) ;;
    graph) COMPREPLY=( $(compgen -W "build query status diff explain path --force" -- "$current") ) ;;
    memory) COMPREPLY=( $(compgen -W "path export import" -- "$current") ) ;;
    memory-context) COMPREPLY=( $(compgen -W "init status doctor backup restore inspect set-freshness entity link set remove related map feedback list export forget outbound inbound both --entity --direction --depth --limit --max-bytes --scope --project --key --input --output --apply --confirm --json" -- "$current") ) ;;
    audit-timer) COMPREPLY=( $(compgen -W "--on-calendar --para-root --render-only" -- "$current") ) ;;
    uninstall) COMPREPLY=( $(compgen -W "--dry-run --yes --purge-memory --purge-packs --live-root --pi-live-root --kimi-live-root" -- "$current") ) ;;
    completion) COMPREPLY=( $(compgen -W "bash zsh fish" -- "$current") ) ;;
  esac
}
complete -F _cairn_complete cairn
EOF
    ;;
  zsh)
    sed "s/__CAIRN_HARNESSES__/$harnesses/g" <<'EOF'
#compdef cairn
_cairn() {
  local -a commands
  commands=(
    'bootstrap:scaffold a project'
    'setup:configure selected project harnesses'
    'memory-server:run the memory MCP server'
    'memory-context:inspect or explicitly create a fresh tracked memory store'
    'sync:install the Claude operating layer'
    'sync-pi:install the Pi trajectory extension and graph prompt'
    'sync-kimi:install the Kimi graph Skill'
    'sync-omp:install the oh-my-pi memory extension'
    'doctor:check runtime dependencies and endpoints'
    'security:audit local security posture'
    'team:operate opt-in reviewed team continuity'
    'trajectory:search, inspect and prune local session trajectories'
    'artifact:inspect, delete, and prune local artifacts'
    'evidence:inspect and manage local Git-linked work evidence'
    'playbook:evaluate and record bounded agent workflow policy'
    'capabilities:inspect and manage project capability state'
    'mcp-tools:inspect and restrict MCP tool exposure'
    'pack:manage immutable context packs and skill approvals'
    'proposals:review and apply session memory proposals'
    'wiki-evidence:check explicit local citations and source digests'
    'continuation:create and read non-consuming continuation context'
    'notes:distill and search local hindsight notes'
    'eval:run and inspect default-off local evaluations'
    'skill:review and evaluate evidence-backed skill improvements'
    'graph:inspect a published Graphify graph'
    'memory:manage the durable memory store'
    'audit-timer:install a memory and wiki audit timer'
    'uninstall:remove installed Cairnkeep components safely'
    'completion:generate shell completion'
    'version:show the installed version'
    'help:show help'
  )
  if (( CURRENT == 2 )); then
    _describe 'command' commands
    return
  fi
  case $words[2] in
    bootstrap) _arguments '--untracked[keep scaffold out of Git]' '*:project directory:_files -/' ;;
    setup) _arguments '*:project directory:_files -/' '--git[Git mode]:mode:(init existing none)' '--harness[selected harnesses]:harnesses:(__CAIRN_HARNESSES__)' '--memory[memory mode]:mode:(local none)' '--policy[setup policy]:file:_files' '--yes[confirm setup]' '--json[emit JSON]' ;;
    sync) _arguments '--apply[apply changes]' '--live-root[project Claude root]:directory:_files -/' ;;
    sync-pi) _arguments '--apply[apply changes]' '--live-root[Pi agent root]:directory:_files -/' ;;
    sync-kimi) _arguments '--apply[apply changes]' '--live-root[Kimi Code root]:directory:_files -/' ;;
    sync-omp) _arguments '--apply[apply changes]' '--live-root[omp agent root]:directory:_files -/' ;;
    doctor) _arguments '--repair[repair safe derived metadata and indexes]' '--remote[probe a fresh authenticated remote MCP session]' '--search[also probe remote search using existing server providers]' '--scope[one concrete remote scope]:scope:' '--project-id[explicit remote project identity]:project ID:' '--timeout-ms[per-stage deadline 250..30000 ms]:milliseconds:' '--json[emit redacted remote diagnostic JSON]' ;;
    security) _values 'security command' doctor '--project[project root]:directory:_files -/' '--json[emit JSON]' ;;
    memory-context) _values 'memory context command' init status doctor backup restore inspect set-freshness entity link set remove related map feedback list export forget '--entity[explicit ID or alias]:entity:' '--direction[traversal direction]:direction:(outbound inbound both)' '--depth[bounded traversal]:depth:(1 2)' '--limit[node or map entry limit]:limit:' '--max-bytes[map UTF-8 budget 1024..8192]:bytes:' '--scope[concrete memory scope]:scope:' '--project[project root]:directory:_files -/' '--key[live ordinary key]:key:' '--input[snapshot or curation JSON]:file:_files' '--output[new snapshot file]:file:_files' '--apply[apply confirmed plan]' '--confirm[exact plan digest]:digest:' '--json[emit JSON]' ;;
    team) _values 'team command' connect disconnect init project member credential create set remove issue revoke serve mcp list read search history propose proposals proposal-show review audit audit-export audit-verify audit-archive doctor backup restore memory-delete '--previous[previous archive segment]:file:_files' '--backup[verified backup file]:file:_files' '--page-size[page bound]:value:' '--cursor[continuation]:value:' '--read-only[observe-only backup]' '--organization[team option]:value:' '--data[team option]:value:' '--project[team option]:value:' '--roles[team option]:value:' '--class[team option]:value:' '--expires-at[team option]:value:' '--output[team option]:value:' '--input[team option]:value:' '--confirm[team option]:value:' '--port[team option]:value:' '--key[team option]:value:' '--query[team option]:value:' '--proposal[team option]:value:' '--decision[team option]:value:' '--revision[team option]:value:' '--apply[apply plan]' '--yes[confirm plan]' '--client[client diagnostics]' '--url[team URL]:value:' '--token-file[private credential file]:file:_files' '--harness[team adapters]:value:' '--access[tool profile]:value:(read-only full)' '--connection[private connection file]:file:_files' '--project-root[team option]:value:' ;;
    trajectory) _values 'trajectory command' list show prune search read ;;
    artifact)
      case $words[3] in
        list) _arguments '--kind[filter by exact artifact kind]:kind:(compaction_summary diff test_output generated_file)' '--session[filter by exact session reference]:session:' '--json[emit JSON]' ;;
        show) _arguments '1:artifact ID or prefix:' '--json[emit JSON]' ;;
        delete) _arguments '1:artifact ID or prefix:' '--dry-run[report without deleting]' '--json[emit JSON]' ;;
        prune) _arguments '--dry-run[report without pruning]' '--include-protected[allow removal of the newest valid project compaction]' '--json[emit JSON]' ;;
        *) _values 'artifact command' list show delete prune ;;
      esac
      ;;
    evidence) _values 'work evidence command' list show delete prune doctor '--status[filter records]:status:(pending complete)' '--dry-run[report without mutation]' '--repair[remove safe temporary remnants]' '--json[emit JSON]' ;;
    playbook) _values 'playbook command' list status init set enable disable reset check record receipts instructions doctor minimal balanced strict must should may off start finish install remove context.recall context.explore work.plan verify.tests review.repository review.security docs.update learning.capture '--project[project root]:directory:_files -/' '--json[emit JSON]' '--enforce[fail when must evidence is missing]' '--changed[changed project path]:file:_files' '--change-type[change type]:type:(code tests docs config dependencies security)' '--complexity[task complexity]:level:(trivial standard complex)' '--familiarity[context familiarity]:level:(known mixed unfamiliar)' '--risk[task risk]:level:(low normal high security)' '--public-change[public behavior changed]' '--completed[completed action]:action:' '--skipped[skipped action and reason]:evidence:' '--failed[failed action and reason]:evidence:' '--actor[local actor label]:actor:' '--actor-kind[local actor kind]:kind:(user agent service)' '--session[session label]:session:' '--policy[policy digest]:digest:' '--decision[decision digest]:digest:' '--event[lifecycle event]:event:(start check finish)' '--action[canonical action]:action:(context.recall context.explore work.plan verify.tests review.repository review.security docs.update learning.capture)' '--outcome[outcome]:outcome:(completed skipped failed)' '--reason[bounded reason]:reason:' ;;
    mcp-tools) _values 'MCP tool profile command' list status set reset full read-only custom '--tool[allow an exact tool]:tool:' '--project[project root]:directory:_files -/' '--json[emit JSON]' ;;
    pack) _values 'context pack command' init lock validate install import-okf validate-okf export-okf list show remove enable disable update skills approve-skill revoke-skill doctor '--ref[pinned Git ref]:ref:' '--project[project root]:directory:_files -/' '--project-id[remote project ID]:project ID:' '--output[export output directory]:directory:_files -/' '--file[explicit project Markdown file]:file:_files' '--note[promoted shared note ID]:note ID:' '--check[inspect update or export]' '--apply[apply update or export]' '--confirm[confirm digest]:digest:' '--repair[remove only invalid derived context cache state]' '--json[emit JSON]' ;;
    proposals) _values 'memory proposal command' create list show apply doctor consolidate '--input[consolidation candidates]:file:_files' '--session[trajectory session ID]:session:' '--scope[memory scope]:scope:' '--model[extraction model]:model:' '--category[extraction category]:category:' '--project[project root]:directory:_files -/' '--json[emit JSON]' ;;
    wiki-evidence) _values 'evidence command' plan apply check '--input[manifest or plan]:file:_files' '--confirm[exact digest]:digest:' '--project[project root]:directory:_files -/' '--json[emit JSON]' ;;
    continuation) _values 'continuation command' create show '--input[packet input]:file:_files' '--max-bytes[output byte budget]:bytes:' '--project[owner project]:directory:_files -/' '--json[emit JSON]' ;;
    capabilities)
      case $words[3] in
        list|status) _arguments '--json[emit JSON]' ;;
        enable|disable) _arguments '1:capability ID:(memory.write memory.search notes.distill wiki graph security.audit route.check context.explore)' '--json[emit JSON]' ;;
        reset) _arguments '1:capability ID:(memory.write memory.search notes.distill wiki graph security.audit route.check context.explore)' '--all[reset every override]' '--json[emit JSON]' ;;
        logging) _values 'logging operation' enable disable reset '--json[emit JSON]' ;;
        *) _values 'capability command' list status enable disable reset logging ;;
      esac
      ;;
    notes) _values 'notes command' distill search-error promote doctor ;;
    eval)
      case $words[3] in
        validate) _arguments '--task-set[task-set manifest]:file:_files' '--adapter[adapter configuration]:file:_files' '--output[local output root]:directory:_files -/' '--repetitions[repetition count]:count:' '--seed[deterministic seed]:seed:' '--json[emit JSON]' ;;
        run) _arguments '--task-set[task-set manifest]:file:_files' '--adapter[adapter configuration]:file:_files' '--output[local output root]:directory:_files -/' '--repetitions[repetition count]:count:' '--seed[deterministic seed]:seed:' '--yes[confirm execution]' '--json[emit JSON]' ;;
        ablate) _arguments '--disable[capability to disable]:capability ID:(memory.write memory.search notes.distill wiki graph security.audit route.check context.explore)' '--task-set[task-set manifest]:file:_files' '--adapter[adapter configuration]:file:_files' '--output[local output root]:directory:_files -/' '--repetitions[repetition count]:count:' '--seed[deterministic seed]:seed:' '--yes[confirm execution]' '--json[emit JSON]' ;;
        report) _arguments '--experiment[experiment ID]:experiment ID:' '--json[emit JSON]' ;;
        prune) _arguments '--older-than-days[retention age]:days:' '--dry-run[report without pruning]' '--json[emit JSON]' ;;
        delete) _arguments '--experiment[experiment ID]:experiment ID:' '--dry-run[report without deleting]' '--json[emit JSON]' ;;
        protocol) _arguments '--trajectory[normalized trajectory export]:file:_files' '--codex-jsonl[single-turn Codex exec JSONL export]:file:_files' '--capture-authorized[assert operator authorization for capture]' '--json[emit JSON]' ;;
        *) _values 'eval command' validate run ablate report prune delete protocol ;;
      esac
      ;;
    skill)
      case $words[3] in
        harvest) _arguments '--project[project root]:directory:_files -/' '--minimum-occurrences[minimum recurring failures]:count:' '--json[emit JSON]' ;;
        list) _arguments '--project[project root]:directory:_files -/' '--kind[artifact kind]:kind:(candidate proposal evaluation application)' '--json[emit JSON]' ;;
        show) _arguments '--project[project root]:directory:_files -/' '--kind[artifact kind]:kind:(candidate proposal evaluation application)' '--id[artifact ID]:artifact ID:' '--json[emit JSON]' ;;
        review) _arguments '--project[project root]:directory:_files -/' '--candidate[candidate ID]:candidate ID:' '--approve[approve evidence]' '--json[emit JSON]' ;;
        propose) _arguments '--project[project root]:directory:_files -/' '--candidate[candidate ID]:candidate ID:' '--target[existing SKILL.md]:file:_files' '--adapter[proposal adapter configuration]:file:_files' '--edit-budget[maximum edits]:count:' '--json[emit JSON]' ;;
        evaluate) _arguments '--project[project root]:directory:_files -/' '--proposal[proposal ID]:proposal ID:' '--exploration-task-set[exploration task set]:file:_files' '--confirmation-task-set[confirmation task set]:file:_files' '--adapter[evaluation adapter configuration]:file:_files' '--output[report root]:directory:_files -/' '--repetitions[repetition count]:count:' '--seed[deterministic seed]:seed:' '--minimum-improvement[distinct improved tasks]:count:' '--yes[confirm execution]' '--json[emit JSON]' ;;
        apply) _arguments '--project[project root]:directory:_files -/' '--proposal[proposal ID]:proposal ID:' '--evaluation[evaluation ID]:evaluation ID:' '--confirm[exact proposal digest]:digest:' '--json[emit JSON]' ;;
        rollback) _arguments '--project[project root]:directory:_files -/' '--application[application ID]:application ID:' '--confirm[confirm rollback]' '--json[emit JSON]' ;;
        *) _values 'skill command' harvest list show review propose evaluate apply rollback ;;
      esac
      ;;
    graph) _values 'graph command' build query status diff explain path '--force[allow a smaller graph after code deletion]' ;;
    memory) _values 'memory command' path export import ;;
    audit-timer) _arguments '--on-calendar[systemd calendar]:calendar:' '--para-root[PARA root]:directory:_files -/' '--render-only[render directory]:directory:_files -/' ;;
    uninstall) _arguments '--dry-run[show changes]' '--yes[skip confirmation]' '--purge-memory[delete memory]' '--purge-packs[delete context packs]' '--live-root[project Claude root]:directory:_files -/' '--pi-live-root[Pi agent root]:directory:_files -/' '--kimi-live-root[Kimi Code root]:directory:_files -/' '*:project directory:_files -/' ;;
    completion) _values 'shell' bash zsh fish ;;
    *) _arguments '*:argument:_files' ;;
  esac
}
_cairn "$@"
EOF
    ;;
  fish)
    sed "s/__CAIRN_HARNESSES__/$harnesses/g" <<'EOF'
complete -c cairn -f
for command in bootstrap setup memory-server memory-context sync sync-pi sync-kimi sync-omp doctor security team trajectory artifact evidence playbook capabilities mcp-tools pack proposals notes eval skill graph memory audit-timer uninstall completion version help wiki-evidence continuation
complete -c cairn -n "not __fish_seen_subcommand_from bootstrap setup memory-server memory-context sync sync-pi sync-kimi sync-omp doctor security team trajectory artifact evidence playbook capabilities mcp-tools pack proposals notes eval skill graph memory audit-timer uninstall completion version help wiki-evidence continuation" -a $command
end
complete -c cairn -n "__fish_seen_subcommand_from sync" -l apply
complete -c cairn -n "__fish_seen_subcommand_from sync" -l live-root -r
complete -c cairn -n "__fish_seen_subcommand_from sync-pi" -l apply
complete -c cairn -n "__fish_seen_subcommand_from sync-pi" -l live-root -r
complete -c cairn -n "__fish_seen_subcommand_from sync-kimi" -l apply
complete -c cairn -n "__fish_seen_subcommand_from sync-kimi" -l live-root -r
complete -c cairn -n "__fish_seen_subcommand_from sync-omp" -l apply
complete -c cairn -n "__fish_seen_subcommand_from sync-omp" -l live-root -r
complete -c cairn -n "__fish_seen_subcommand_from bootstrap" -l untracked
complete -c cairn -n "__fish_seen_subcommand_from setup" -l git -r -a "init existing none"
complete -c cairn -n "__fish_seen_subcommand_from setup" -l harness -r -a "__CAIRN_HARNESSES__"
complete -c cairn -n "__fish_seen_subcommand_from setup" -l memory -r -a "local none"
complete -c cairn -n "__fish_seen_subcommand_from setup" -l policy -r
complete -c cairn -n "__fish_seen_subcommand_from setup" -l yes
complete -c cairn -n "__fish_seen_subcommand_from setup" -l json
complete -c cairn -n "__fish_seen_subcommand_from memory" -a "path export import"
complete -c cairn -n "__fish_seen_subcommand_from doctor" -l repair
complete -c cairn -n "__fish_seen_subcommand_from doctor" -l remote
complete -c cairn -n "__fish_seen_subcommand_from doctor" -l search
complete -c cairn -n "__fish_seen_subcommand_from doctor" -l scope -r
complete -c cairn -n "__fish_seen_subcommand_from doctor" -l project-id -r
complete -c cairn -n "__fish_seen_subcommand_from doctor" -l timeout-ms -r
complete -c cairn -n "__fish_seen_subcommand_from doctor" -l json
complete -c cairn -n "__fish_seen_subcommand_from security" -a "doctor"
complete -c cairn -n "__fish_seen_subcommand_from security" -l project -r
complete -c cairn -n "__fish_seen_subcommand_from security" -l json
complete -c cairn -n "__fish_seen_subcommand_from team" -a "connect disconnect init project member credential create set remove issue revoke serve mcp list read search history propose proposals proposal-show review audit audit-export audit-verify audit-archive doctor backup restore memory-delete"
complete -c cairn -n "__fish_seen_subcommand_from team" -l previous -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l backup -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l page-size -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l cursor -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l read-only
complete -c cairn -n "__fish_seen_subcommand_from team" -l organization -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l data -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l project -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l roles -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l class -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l expires-at -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l output -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l input -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l confirm -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l port -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l key -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l query -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l proposal -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l decision -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l revision -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l project-root -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l connection -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l client
complete -c cairn -n "__fish_seen_subcommand_from team" -l url -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l token-file -r
complete -c cairn -n "__fish_seen_subcommand_from team" -l harness -r -a "claude opencode qwen codex"
complete -c cairn -n "__fish_seen_subcommand_from team" -l access -r -a "read-only full"
complete -c cairn -n "__fish_seen_subcommand_from team" -l apply
complete -c cairn -n "__fish_seen_subcommand_from team" -l yes
complete -c cairn -n "__fish_seen_subcommand_from trajectory; and not __fish_seen_subcommand_from list show prune search read" -a "list show prune search read"
complete -c cairn -n "__fish_seen_subcommand_from artifact" -a "list show delete prune"
complete -c cairn -n "__fish_seen_subcommand_from artifact; and __fish_seen_subcommand_from list" -l kind -r
complete -c cairn -n "__fish_seen_subcommand_from artifact; and __fish_seen_subcommand_from list" -l session -r
complete -c cairn -n "__fish_seen_subcommand_from artifact; and __fish_seen_subcommand_from list show delete prune" -l json
complete -c cairn -n "__fish_seen_subcommand_from artifact; and __fish_seen_subcommand_from delete prune" -l dry-run
complete -c cairn -n "__fish_seen_subcommand_from artifact; and __fish_seen_subcommand_from prune" -l include-protected
complete -c cairn -n "__fish_seen_subcommand_from evidence" -a "list show delete prune doctor"
complete -c cairn -n "__fish_seen_subcommand_from evidence; and __fish_seen_subcommand_from list" -l status -r -a "pending complete"
complete -c cairn -n "__fish_seen_subcommand_from evidence; and __fish_seen_subcommand_from list show delete prune doctor" -l json
complete -c cairn -n "__fish_seen_subcommand_from evidence; and __fish_seen_subcommand_from delete prune" -l dry-run
complete -c cairn -n "__fish_seen_subcommand_from evidence; and __fish_seen_subcommand_from doctor" -l repair
complete -c cairn -n "__fish_seen_subcommand_from playbook; and not __fish_seen_subcommand_from list status init set enable disable reset check record receipts instructions doctor" -a "list status init set enable disable reset check record receipts instructions doctor"
complete -c cairn -n "__fish_seen_subcommand_from playbook" -l project -r
complete -c cairn -n "__fish_seen_subcommand_from playbook" -l json
complete -c cairn -n "__fish_seen_subcommand_from playbook; and __fish_seen_subcommand_from init set" -a "minimal balanced strict"
complete -c cairn -n "__fish_seen_subcommand_from playbook; and __fish_seen_subcommand_from check" -a "start check finish"
complete -c cairn -n "__fish_seen_subcommand_from playbook; and __fish_seen_subcommand_from check" -l enforce
complete -c cairn -n "__fish_seen_subcommand_from playbook; and __fish_seen_subcommand_from check" -l changed -r
complete -c cairn -n "__fish_seen_subcommand_from playbook; and __fish_seen_subcommand_from enable disable reset" -a "context.recall context.explore work.plan verify.tests review.repository review.security docs.update learning.capture"
complete -c cairn -n "__fish_seen_subcommand_from playbook; and __fish_seen_subcommand_from enable" -a "must should may"
complete -c cairn -n "__fish_seen_subcommand_from playbook; and __fish_seen_subcommand_from instructions" -a "install check remove"
complete -c cairn -n "__fish_seen_subcommand_from playbook; and __fish_seen_subcommand_from check" -l complexity -r -a "trivial standard complex"
complete -c cairn -n "__fish_seen_subcommand_from playbook; and __fish_seen_subcommand_from check" -l familiarity -r -a "known mixed unfamiliar"
complete -c cairn -n "__fish_seen_subcommand_from playbook; and __fish_seen_subcommand_from check" -l risk -r -a "low normal high security"
complete -c cairn -n "__fish_seen_subcommand_from playbook; and __fish_seen_subcommand_from check" -l public-change
complete -c cairn -n "__fish_seen_subcommand_from playbook; and __fish_seen_subcommand_from check" -l completed -r
complete -c cairn -n "__fish_seen_subcommand_from playbook; and __fish_seen_subcommand_from check" -l skipped -r
complete -c cairn -n "__fish_seen_subcommand_from playbook; and __fish_seen_subcommand_from check" -l failed -r
complete -c cairn -n "__fish_seen_subcommand_from capabilities; and not __fish_seen_subcommand_from list status enable disable reset logging" -a "list status enable disable reset logging"
complete -c cairn -n "__fish_seen_subcommand_from capabilities; and __fish_seen_subcommand_from enable disable; and not __fish_seen_subcommand_from memory.write memory.search notes.distill wiki graph security.audit route.check context.explore" -a "memory.write memory.search notes.distill wiki graph security.audit route.check context.explore"
complete -c cairn -n "__fish_seen_subcommand_from capabilities; and __fish_seen_subcommand_from reset; and not __fish_seen_subcommand_from memory.write memory.search notes.distill wiki graph security.audit route.check context.explore" -a "memory.write memory.search notes.distill wiki graph security.audit route.check context.explore"
complete -c cairn -n "__fish_seen_subcommand_from capabilities; and __fish_seen_subcommand_from reset" -l all
complete -c cairn -n "__fish_seen_subcommand_from capabilities; and __fish_seen_subcommand_from logging; and not __fish_seen_subcommand_from enable disable reset" -a "enable disable reset"
complete -c cairn -n "__fish_seen_subcommand_from capabilities; and __fish_seen_subcommand_from list status enable disable reset logging" -l json
complete -c cairn -n "__fish_seen_subcommand_from mcp-tools" -a "list status set reset"
complete -c cairn -n "__fish_seen_subcommand_from mcp-tools; and __fish_seen_subcommand_from set" -a "full read-only custom"
complete -c cairn -n "__fish_seen_subcommand_from mcp-tools" -l project -r
complete -c cairn -n "__fish_seen_subcommand_from mcp-tools" -l tool -r
complete -c cairn -n "__fish_seen_subcommand_from mcp-tools" -l json
complete -c cairn -n "__fish_seen_subcommand_from pack" -a "init lock validate install import-okf validate-okf export-okf list show remove enable disable update skills approve-skill revoke-skill doctor"
complete -c cairn -n "__fish_seen_subcommand_from pack" -l project -r
complete -c cairn -n "__fish_seen_subcommand_from pack" -l project-id -r
complete -c cairn -n "__fish_seen_subcommand_from pack" -l ref -r
complete -c cairn -n "__fish_seen_subcommand_from pack" -l confirm -r
complete -c cairn -n "__fish_seen_subcommand_from pack" -l json
complete -c cairn -n "__fish_seen_subcommand_from pack; and __fish_seen_subcommand_from doctor" -l repair
complete -c cairn -n "__fish_seen_subcommand_from proposals" -a "create list show apply doctor consolidate"
complete -c cairn -n "__fish_seen_subcommand_from proposals" -l input -r
complete -c cairn -n "__fish_seen_subcommand_from wiki-evidence" -a "plan apply check"
complete -c cairn -n "__fish_seen_subcommand_from continuation" -a "create show"
for command in wiki-evidence continuation
complete -c cairn -n "__fish_seen_subcommand_from $command" -l input -r
complete -c cairn -n "__fish_seen_subcommand_from $command" -l project -r
complete -c cairn -n "__fish_seen_subcommand_from $command" -l json
end
complete -c cairn -n "__fish_seen_subcommand_from wiki-evidence" -l confirm -r
complete -c cairn -n "__fish_seen_subcommand_from continuation" -l max-bytes -r
complete -c cairn -n "__fish_seen_subcommand_from proposals" -l session -r
complete -c cairn -n "__fish_seen_subcommand_from proposals" -l scope -r
complete -c cairn -n "__fish_seen_subcommand_from proposals" -l model -r
complete -c cairn -n "__fish_seen_subcommand_from proposals" -l category -r
complete -c cairn -n "__fish_seen_subcommand_from proposals" -l project -r
complete -c cairn -n "__fish_seen_subcommand_from proposals" -l json
complete -c cairn -n "__fish_seen_subcommand_from notes" -a "distill search-error promote doctor"
complete -c cairn -n "__fish_seen_subcommand_from eval; and not __fish_seen_subcommand_from validate run ablate report prune delete protocol" -a "validate run ablate report prune delete protocol"
complete -c cairn -n "__fish_seen_subcommand_from eval; and __fish_seen_subcommand_from protocol" -l trajectory -r
complete -c cairn -n "__fish_seen_subcommand_from eval; and __fish_seen_subcommand_from protocol" -l codex-jsonl -r
complete -c cairn -n "__fish_seen_subcommand_from eval; and __fish_seen_subcommand_from protocol" -l capture-authorized
complete -c cairn -n "__fish_seen_subcommand_from eval; and __fish_seen_subcommand_from validate run ablate" -l task-set -r
complete -c cairn -n "__fish_seen_subcommand_from eval; and __fish_seen_subcommand_from validate run ablate" -l adapter -r
complete -c cairn -n "__fish_seen_subcommand_from eval; and __fish_seen_subcommand_from validate run ablate" -l output -r
complete -c cairn -n "__fish_seen_subcommand_from eval; and __fish_seen_subcommand_from validate run ablate" -l repetitions -r
complete -c cairn -n "__fish_seen_subcommand_from eval; and __fish_seen_subcommand_from validate run ablate" -l seed -r
complete -c cairn -n "__fish_seen_subcommand_from eval; and __fish_seen_subcommand_from run ablate" -l yes
complete -c cairn -n "__fish_seen_subcommand_from eval; and __fish_seen_subcommand_from ablate" -l disable -r -a "memory.write memory.search notes.distill wiki graph security.audit route.check context.explore"
complete -c cairn -n "__fish_seen_subcommand_from eval; and __fish_seen_subcommand_from report delete" -l experiment -r
complete -c cairn -n "__fish_seen_subcommand_from eval; and __fish_seen_subcommand_from prune" -l older-than-days -r
complete -c cairn -n "__fish_seen_subcommand_from eval; and __fish_seen_subcommand_from prune delete" -l dry-run
complete -c cairn -n "__fish_seen_subcommand_from eval; and __fish_seen_subcommand_from validate run ablate report prune delete protocol" -l json
complete -c cairn -n "__fish_seen_subcommand_from skill; and not __fish_seen_subcommand_from harvest list show review propose evaluate apply rollback" -a "harvest list show review propose evaluate apply rollback"
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from harvest list show review propose evaluate apply rollback" -l project -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from harvest list show review propose evaluate apply rollback" -l json
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from harvest" -l minimum-occurrences -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from list show" -l kind -r -a "candidate proposal evaluation application"
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from show" -l id -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from review propose" -l candidate -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from review" -l approve
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from propose" -l target -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from propose evaluate" -l adapter -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from propose" -l edit-budget -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from evaluate apply" -l proposal -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from evaluate" -l exploration-task-set -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from evaluate" -l confirmation-task-set -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from evaluate" -l output -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from evaluate" -l repetitions -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from evaluate" -l seed -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from evaluate" -l minimum-improvement -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from evaluate" -l yes
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from apply" -l evaluation -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from apply" -l confirm -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from rollback" -l application -r
complete -c cairn -n "__fish_seen_subcommand_from skill; and __fish_seen_subcommand_from rollback" -l confirm
complete -c cairn -n "__fish_seen_subcommand_from graph" -a "build query status diff explain path"
complete -c cairn -n "__fish_seen_subcommand_from graph; and __fish_seen_subcommand_from build" -l force
complete -c cairn -n "__fish_seen_subcommand_from completion" -a "bash zsh fish"
complete -c cairn -n "__fish_seen_subcommand_from memory-context" -a "init status doctor backup restore inspect set-freshness entity link set remove related map feedback list export forget"
complete -c cairn -n "__fish_seen_subcommand_from memory-context" -l entity -r
complete -c cairn -n "__fish_seen_subcommand_from memory-context" -l direction -r -a "outbound inbound both"
complete -c cairn -n "__fish_seen_subcommand_from memory-context" -l depth -r -a "1 2"
complete -c cairn -n "__fish_seen_subcommand_from memory-context" -l limit -r
complete -c cairn -n "__fish_seen_subcommand_from memory-context" -l max-bytes -r
complete -c cairn -n "__fish_seen_subcommand_from memory-context" -l key -r
complete -c cairn -n "__fish_seen_subcommand_from memory-context" -l input -r
complete -c cairn -n "__fish_seen_subcommand_from memory-context" -l output -r
complete -c cairn -n "__fish_seen_subcommand_from memory-context" -l scope -r
complete -c cairn -n "__fish_seen_subcommand_from memory-context" -l project -r
complete -c cairn -n "__fish_seen_subcommand_from memory-context" -l apply
complete -c cairn -n "__fish_seen_subcommand_from memory-context" -l confirm -r
complete -c cairn -n "__fish_seen_subcommand_from memory-context" -l json
complete -c cairn -n "__fish_seen_subcommand_from uninstall" -l pi-live-root -r
complete -c cairn -n "__fish_seen_subcommand_from uninstall" -l kimi-live-root -r
complete -c cairn -n "__fish_seen_subcommand_from uninstall" -l purge-memory
complete -c cairn -n "__fish_seen_subcommand_from uninstall" -l purge-packs
EOF
    ;;
  *)
    printf 'usage: cairn completion bash|zsh|fish\n' >&2
    exit 2
    ;;
esac
