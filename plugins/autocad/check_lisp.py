"""A quick check of lwkviewer.lsp where AutoCAD is not at hand:
parentheses balanced (strings and ; comments left out), each top-level form
closed, every lwk: function it calls defined, and the commands there.

    python3 plugins/autocad/check_lisp.py plugins/autocad/lwkviewer.lsp
"""
import re
import sys


def scan(text):
    depth, line, forms, i, in_str = 0, 1, 0, 0, False
    code = []                       # the text with strings and comments blanked
    while i < len(text):
        c = text[i]
        if c == "\n":
            line += 1
        if in_str:
            if c == "\\":
                code.append("  ")
                i += 2
                continue
            if c == '"':
                in_str = False
            code.append(" " if c != "\n" else "\n")
        elif c == '"':
            in_str = True
            code.append(" ")
        elif c == ";":
            j = text.find("\n", i)
            j = len(text) if j < 0 else j
            code.append(" " * (j - i))
            i = j
            continue
        else:
            if c == "(":
                depth += 1
            elif c == ")":
                depth -= 1
                if depth < 0:
                    raise SystemExit("line %d: a ) too many" % line)
                if depth == 0:
                    forms += 1
            code.append(c)
        i += 1
    if in_str:
        raise SystemExit("a string is not closed")
    if depth:
        raise SystemExit("%d ( not closed" % depth)
    return "".join(code), forms


def main(path):
    text = open(path, encoding="utf-8").read()
    code, forms = scan(text)
    defined = set(re.findall(r"\(defun\s+([^\s()]+)", code, re.I))
    called = set(re.findall(r"\((lwk:[^\s()]+)", code)) | set(re.findall(r"'(lwk:[^\s()]+)", code))
    missing = sorted(called - defined)
    if missing:
        raise SystemExit("called, not defined: " + ", ".join(missing))
    for cmd in ("c:LWKVIEWERLOGIN", "c:LWKVIEWERPUBLISH"):
        if cmd not in defined:
            raise SystemExit("no command " + cmd)
    print("ok: %d top-level forms, %d functions (%s)" % (forms, len(defined), ", ".join(sorted(defined))))


if __name__ == "__main__":
    main(sys.argv[1])
