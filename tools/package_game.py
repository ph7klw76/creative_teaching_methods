"""Build the skill download and offline prompt builder. Run with --check to verify."""
import argparse
from io import BytesIO
from pathlib import Path
import json
import re
import zipfile

ROOT = Path(__file__).resolve().parents[1]
NAME = 'physics-discovery-game'
SKILL = ROOT / '.agents' / 'skills' / NAME
PUBLIC = ROOT / 'docs' / NAME
FILES = ('SKILL.md', 'agents/openai.yaml', 'references/mission-patterns.md',
         'references/assessment.md', 'references/master-prompt.txt')


def content(path):
    return path.read_text(encoding='utf-8').rstrip() + '\n'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    check = parser.parse_args().check
    bundle = BytesIO()
    with zipfile.ZipFile(bundle, 'w') as archive:
        for file in FILES:
            entry = zipfile.ZipInfo(NAME + '/' + file, date_time=(2024, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, content(SKILL / file).encode('utf-8'))
    with zipfile.ZipFile(bundle) as archive:
        assert archive.testzip() is None
        assert len(archive.namelist()) == len(FILES)
        for file in FILES:
            assert archive.read(NAME + '/' + file) == content(SKILL / file).encode('utf-8')

    prompt = content(SKILL / 'references/master-prompt.txt')
    assert prompt.count('[your physics topic]') == 1
    assert prompt.startswith('Use $' + NAME)
    assert 'name: ' + NAME + '\n' in content(SKILL / 'SKILL.md')
    for ref in FILES[2:]:
        assert '(' + ref + ')' in content(SKILL / 'SKILL.md')
    script = PUBLIC / 'builder.js'
    # Pages treats a leading YAML block in standalone text files as site metadata.
    # Package the complete skill in the builder so both downloads keep the same header.
    js = content(script)
    for name, text in [('discoverySkill', content(SKILL / 'SKILL.md')),
                       ('discoveryPrompt', prompt.strip())]:
        assignment = f'const {name} = ' + json.dumps(text, ensure_ascii=False) + ';'
        js, matches = re.subn(rf'^const {name} = .*;$', lambda _: assignment, js, flags=re.MULTILINE)
        assert matches == 1
    outputs = {
        PUBLIC.with_suffix('.zip'): bundle.getvalue(),
        PUBLIC / 'master-prompt.txt': prompt,
        script: js
    }
    for path, expected in outputs.items():
        if check:
            actual = path.read_bytes() if isinstance(expected, bytes) else content(path)
            if actual != expected:
                raise SystemExit(f'{path.name} differs. Run python tools/package_game.py')
        elif isinstance(expected, bytes):
            path.write_bytes(expected)
        else:
            path.write_text(expected, encoding='utf-8', newline='\n')
    print('Verified' if check else 'Built', NAME, 'with', len(FILES), 'files and matching prompt.')


if __name__ == '__main__':
    main()
