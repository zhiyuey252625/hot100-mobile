"""Run one or more local examples for every solution: python verify.py."""
from pathlib import Path
import ast
import json
import re

raw = Path(__file__).with_name("problems.js").read_text(encoding="utf-8")
groups = json.loads(raw.removeprefix("window.HOT100 = ").strip().removesuffix(";"))
assert len(groups) == 17
questions = {q["id"]: q for g in groups for q in g["questions"]}
assert sum(len(g["questions"]) for g in groups) == len(questions) == 100
assert len({q["slug"] for q in questions.values()}) == 100
assert all(re.fullmatch(r"[a-z0-9-]+", q["slug"]) for q in questions.values())
assert all(
    q["codeThinkingUrl"].startswith("https://programmercarl.com/hot100/") and
    re.search(r"/0*"+str(q["id"])+r"\.", q["codeThinkingUrl"])
    for q in questions.values()
)

class ListNode:
    def __init__(self, val=0, next=None):
        self.val, self.next = val, next

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

class Node(ListNode):
    def __init__(self, val=0, next=None, random=None):
        super().__init__(val, next)
        self.random = random

def linked(*values):
    head = None
    for n in reversed(values):
        head = ListNode(n, head)
    return head

def values(head):
    result = []
    while head:
        assert len(result) < 10000, "cycle in result"
        result.append(head.val)
        head = head.next
    return result

variant_index = globals().get("variant_index")
tested_variants = set()

def namespace(id):
    assert all(questions[id][k].strip() for k in (
        "title", "slug", "code", "cost", "plain",
    ))
    assert all(questions[id]["example"][k].strip() for k in ("input", "output", "explanation"))
    env = dict(ListNode=ListNode, TreeNode=TreeNode, Node=Node)
    q = questions[id]
    variants = q.get("variants", [])
    assert len({v["title"] for v in variants}) == len(variants)
    assert all(v[key].strip() for v in variants for key in ("title", "cost", "code"))
    solution = q
    if variant_index is not None and variant_index < len(variants):
        solution = variants[variant_index]
        tested_variants.add((id, variant_index))
    lines = solution["code"].splitlines()
    steps = solution["walkthrough"]
    assert steps, id
    tree = ast.parse(solution["code"])
    statement_lines = {node.lineno for node in ast.walk(tree) if isinstance(node, ast.stmt)}
    statement_lines.update(decorator.lineno for node in ast.walk(tree)
        for decorator in getattr(node, "decorator_list", []))
    for step in steps:
        number = step["line"]
        assert 1 <= number <= len(lines) and (number in statement_lines or
            lines[number - 1].lstrip().startswith(("elif ", "else:"))), (id, step)
        assert step["text"].strip(), (id, step)
    exec(compile(tree, f"题目 {id}", "exec"), env)
    covered.add(id)
    return env

def run(id, *args):
    cls = namespace(id)["Solution"]
    name, = [n for n in vars(cls) if not n.startswith("_")]
    return getattr(cls(), name)(*args)

def check(id, expected, *args, normalize=lambda x: x):
    actual = normalize(run(id, *args))
    assert actual == expected, (id, actual, expected)

def changed(id, expected, obj, *other):
    run(id, obj, *other)
    assert obj == expected, (id, obj, expected)

def normalized(rows):
    return sorted(tuple(row) for row in rows)

covered = set()
check(1, [0, 1], [3,3], 6)
check(49, [('aet','eat','tea'), ('tan',)], ['aet','eat','tea','tan'], normalize=lambda rs: normalized(sorted(r) for r in rs))
check(128, 4, [100,4,200,1,3,2,2])
changed(283, [1,3,12,0,0], [0,1,0,3,12])
check(11, 49, [1,8,6,2,5,4,8,3,7])
check(15, [(-1,-1,2),(-1,0,1)], [-1,0,1,2,-1,-4], normalize=normalized)
check(42, 6, [0,1,0,2,1,0,1,3,2,1,2,1])
check(3, 2, 'abba')
check(438, [0,6], 'cbaebabacd', 'abc')
check(560, 3, [1,-1,0], 0)
check(239, [3,3,5,5,6,7], [1,3,-1,-3,5,3,6,7], 3)
check(76, 'BANC', 'ADOBECODEBANC', 'ABC')
check(76, '', 'a', 'aa')
check(53, -1, [-3,-1,-6])
check(56, [[1,6],[8,10],[15,18]], [[1,3],[2,6],[8,10],[15,18]])
changed(189, [5,6,7,1,2,3,4], [1,2,3,4,5,6,7], 10)
check(238, [0,0,9,0,0], [-1,1,0,-3,3])
check(41, 2, [3,4,-1,1])
changed(73, [[0,0,0],[0,4,5],[0,7,8]], [[0,1,2],[3,4,5],[6,7,8]])
check(54, [1,2,3,6,9,8,7,4,5], [[1,2,3],[4,5,6],[7,8,9]])
changed(48, [[7,4,1],[8,5,2],[9,6,3]], [[1,2,3],[4,5,6],[7,8,9]])
check(240, True, [[1,4],[2,5]], 2)
shared = linked(8, 4, 5)
check(160, shared, ListNode(1, shared), ListNode(2, ListNode(3, shared)))
check(206, [3,2,1], linked(1,2,3), normalize=values)
pal = linked(1,2,3,2,1)
check(234, True, pal)
assert values(pal) == [1,2,3,2,1]
cycle = linked(3,2,0,-4)
cycle.next.next.next.next = cycle.next
check(141, True, cycle)
check(141, False, linked(1))
check(142, cycle.next, cycle)
check(21, [1,1,2,3,4,4], linked(1,2,4), linked(1,3,4), normalize=values)
check(2, [0,0,1], linked(9,9), linked(1), normalize=values)
check(19, [], linked(1), 1, normalize=values)
check(24, [2,1,3], linked(1,2,3), normalize=values)
check(25, [3,2,1,4,5], linked(1,2,3,4,5), 3, normalize=values)
node = Node(7, Node(9))
node.next.random = node
clone = run(138, node)
assert clone is not node and clone.next is not node.next and clone.next.random is clone
check(148, [1,2,2,3,4], linked(4,2,1,3,2), normalize=values)
check(23, [1,1,2,3,4,4,5,6], [linked(1,4,5),linked(1,3,4),linked(2,6)], normalize=values)
lru = namespace(146)["LRUCache"](2)
lru.put(1, 1)
lru.put(2, 2)
assert lru.get(1) == 1
lru.put(3, 3)
assert lru.get(2) == -1
t = TreeNode(3, TreeNode(1, None, TreeNode(2)), TreeNode(4))
check(94, [1,2,3,4], t)
check(104, 3, t)
check(226, [3,4,1], TreeNode(3,TreeNode(1),TreeNode(4)), normalize=lambda t: [t.val,t.left.val,t.right.val])
check(101, True, TreeNode(1,TreeNode(2,TreeNode(3)),TreeNode(2,None,TreeNode(3))))
check(543, 3, t)
check(102, [[3],[1,4],[2]], t)
check(108, [1,2,3,4], [1,2,3,4], normalize=lambda t: run(94,t))
check(98, False, TreeNode(5,TreeNode(1),TreeNode(7,TreeNode(4))))
check(98, True, t)
check(230, 2, t, 2)
check(199, [3,4,2], t)
flat = TreeNode(3,TreeNode(1,None,TreeNode(2)),TreeNode(4))
run(114, flat)
fl = []
while flat:
    assert flat.left is None and len(fl) < 4
    fl.append(flat.val)
    flat = flat.right
assert fl == [3,1,2,4]
check(105, [[3],[9,20],[15,7]], [3,9,20,15,7], [9,3,15,20,7], normalize=lambda t: run(102,t))
check(437, 5, TreeNode(0, TreeNode(0), TreeNode(0)), 0)
check(236, t.left, t, t.left, t.left.right)
check(124, 42, TreeNode(-10,TreeNode(9),TreeNode(20,TreeNode(15),TreeNode(7))))
check(200, 3, [list('110'),list('001'),list('100')])
check(994, 4, [[2,1,1],[1,1,0],[0,1,1]])
check(994, -1, [[2,0,1]])
check(207, False, 2, [[0,1],[1,0]])
check(207, True, 2, [[1,0]])
trie = namespace(208)["Trie"]()
trie.insert("apple")
assert trie.search("apple") and not trie.search("app") and trie.startsWith("app")
check(46, 6, [1,2,3], normalize=lambda r: len(set(map(tuple,r))))
check(78, 8, [1,2,3], normalize=lambda r: len(set(map(tuple,r))))
check(17, ['ad','ae','af','bd','be','bf','cd','ce','cf'], '23')
check(39, [(2,2,3),(7,)], [2,3,6,7], 7, normalize=normalized)
check(22, ['((()))','(()())','(())()','()(())','()()()'], 3, normalize=sorted)
board = [list('ABCE'),list('SFCS'),list('ADEE')]
check(79, True, board, 'ABCCED')
assert board == [list('ABCE'),list('SFCS'),list('ADEE')]
check(131, [('a','a','b'),('aa','b')], 'aab', normalize=normalized)
check(51, 2, 4, normalize=len)
check(35, 1, [1,3,5,6], 2)
check(74, True, [[1,3],[5,7]], 5)
check(34, [3,4], [5,7,7,8,8,10], 8)
check(33, 4, [4,5,6,7,0,1,2], 0)
check(153, 0, [4,5,6,7,0,1,2])
check(4, 2.5, [1,2], [3,4])
check(4, 5, [], [5])
check(20, False, '([)]')
check(20, True, '([]{})')
ms = namespace(155)["MinStack"]()
for i in [-2,0,-3]:
    ms.push(i)
assert ms.getMin() == -3
ms.pop()
assert ms.top() == 0 and ms.getMin() == -2
check(394, 'accaccacc', '3[a2[c]]')
check(739, [1,1,4,2,1,1,0,0], [73,74,75,71,69,72,76,73])
check(84, 10, [2,1,5,6,2,3])
check(215, 4, [3,2,3,1,2,4,5,5,6], 4)
check(347, [1,2], [1,1,1,2,2,3], 2, normalize=sorted)
mf = namespace(295)["MedianFinder"]()
for i in [-3,1,2,10]:
    mf.addNum(i)
assert mf.findMedian() == 1.5
check(121, 5, [7,1,5,3,6,4])
check(55, False, [3,2,1,0,4])
check(45, 2, [2,3,1,1,4])
check(763, [9,7,8], 'ababcbacadefegdehijhklij')
check(70, 8, 5)
check(118, [[1],[1,1],[1,2,1],[1,3,3,1]], 4)
check(198, 12, [2,7,9,3,1])
check(279, 3, 12)
check(322, 3, [1,2,5], 11)
check(322, -1, [2], 3)
check(139, True, 'applepenapple', ['apple','pen'])
check(139, False, 'catsandog', ['cats','dog','sand','and','cat'])
check(300, 4, [10,9,2,5,3,7,101,18])
check(152, 24, [-2,3,-4])
check(416, True, [1,5,11,5])
check(416, False, [2,2,3,5])
check(32, 6, '()(())')
check(62, 28, 3, 7)
check(64, 7, [[1,3,1],[1,5,1],[4,2,1]])
check(5, 'bb', 'cbbd')
check(1143, 3, 'abcde', 'ace')
check(72, 3, 'horse', 'ros')
check(136, 4, [4,1,2,1,2])
check(169, 2, [2,2,1,1,1,2,2])
changed(75, [0,0,1,1,2,2], [2,0,2,1,1,0])
changed(31, [1,3,2], [1,2,3])
changed(31, [1,2,3], [3,2,1])
check(287, 2, [1,3,4,2,2])
assert covered == questions.keys(), sorted(questions.keys() - covered)
if variant_index is None:
    import runpy
    count = 0
    for index in range(max((len(q.get("variants", [])) for q in questions.values()), default=0)):
        result = runpy.run_path(__file__, init_globals={"variant_index": index})
        tested = result["tested_variants"]
        assert tested == {(q["id"], index) for q in questions.values() if index < len(q.get("variants", []))}
        count += len(tested)
    print(f"PASS: {len(covered)} main Python solutions; {count} alternatives; {len(groups)} topics.")
