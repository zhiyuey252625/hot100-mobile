window.HOT100 = [
  {
    "name": "哈希",
    "questions": [
      {
        "id": 1,
        "title": "两数之和",
        "slug": "two-sum",
        "level": "EASY",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def twoSum(self, nums, target):\n        # 先建空字典 seen，保存已经读过的数字及其下标。\n        seen = {}\n        for i, x in enumerate(nums):\n            # 读到 x 时先查 target - x；查到就返回两个下标。\n            if target - x in seen:\n                return [seen[target - x], i]\n            # 没找到才存入 x，避免把同一个位置用两次。\n            seen[x] = i",
        "plain": "给你一排数字和一个目标值。从里面挑两个不同位置，让这两个数加起来刚好等于目标。最后交两个位置的下标，从 0 开始数。题目保证有一组答案。",
        "example": {
          "input": "nums = [8, 3, 6, 2]；target = 9",
          "output": "[1, 2]",
          "explanation": "3 和 6 加起来是 9。题目要的是它们从 0 开始数的位置，所以交 [1, 2]，不是 [3, 6]。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0001.two-sum.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "先建空字典 seen，保存已经读过的数字及其下标。"
          },
          {
            "line": 7,
            "text": "读到 x 时先查 target - x；查到就返回两个下标。"
          },
          {
            "line": 10,
            "text": "没找到才存入 x，避免把同一个位置用两次。"
          }
        ]
      },
      {
        "id": 49,
        "title": "字母异位词分组",
        "slug": "group-anagrams",
        "level": "MEDIUM",
        "cost": "O(n(k+1) log(k+2)) 时间，O(n(k+1)) 空间；k 为最大词长",
        "code": "class Solution:\n    def groupAnagrams(self, strs):\n        from collections import defaultdict\n\n        # 用 defaultdict(list) 让每种字母组合都能直接拿到一个列表。\n        groups = defaultdict(list)\n        for word in strs:\n            # 把 word 排序后拼成签名，字母一样的词一定得到同一个签名。\n            signature = ''.join(sorted(word))\n            groups[signature].append(word)\n        # 每次追加的是原词；最后取出字典里的各组列表。\n        return list(groups.values())",
        "plain": "把一批小写英文单词分堆。如果两个单词可以只靠重新排列字母变成对方，就放在同一堆。同一个字母有几份也必须相同。",
        "example": {
          "input": "strs = [\"rat\", \"tar\", \"art\", \"top\"]",
          "output": "[[\"rat\", \"tar\", \"art\"], [\"top\"]]",
          "explanation": "前三个词都能用同一套字母重新排出来；top 和它们用的字母不一样，要另成一组。组与组之间的顺序不限。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0049.group-anagrams.html",
        "walkthrough": [
          {
            "line": 6,
            "text": "用 defaultdict(list) 让每种字母组合都能直接拿到一个列表。"
          },
          {
            "line": 9,
            "text": "把 word 排序后拼成签名，字母一样的词一定得到同一个签名。"
          },
          {
            "line": 12,
            "text": "每次追加的是原词；最后取出字典里的各组列表。"
          }
        ]
      },
      {
        "id": 128,
        "title": "最长连续序列",
        "slug": "longest-consecutive-sequence",
        "level": "MEDIUM",
        "cost": "平均 O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def longestConsecutive(self, nums):\n        # 先把 nums 放入集合，去重并加快查找。\n        values = set(nums)\n        best = 0\n        for x in values:\n            # 如果 x 左边还有相邻数字，就不从这里重复计数。\n            if x - 1 not in values:\n                end = x\n                # 从序列起点往右找，end 停在第一个缺少的数；用 end - x 更新\n                # best，最后返回 best。\n                while end in values:\n                    end += 1\n                best = max(best, end - x)\n        return best",
        "plain": "在未排序数组中找最长的连续整数序列，元素不必在原数组中相邻。",
        "example": {
          "input": "nums = [8, 4, 2, 3, 3, 10]",
          "output": "3",
          "explanation": "2、3、4 在数轴上连成一段，尽管它们在数组里没有按顺序排着。两个 3 只算一个。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0128.longest-consecutive-sequence.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "先把 nums 放入集合，去重并加快查找。"
          },
          {
            "line": 8,
            "text": "如果 x 左边还有相邻数字，就不从这里重复计数。"
          },
          {
            "line": 12,
            "text": "从序列起点往右找，end 停在第一个缺少的数；用 end - x 更新 best，最后返回 best。"
          }
        ]
      }
    ]
  },
  {
    "name": "双指针",
    "questions": [
      {
        "id": 283,
        "title": "移动零",
        "slug": "move-zeroes",
        "level": "EASY",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def moveZeroes(self, nums):\n        # write 指向下一个该写入非零元素的位置，从 0 开始。\n        write = 0\n        for x in nums:\n            # 每读到一个非零 x，就写入 nums[write] 并前移 write，保留原顺序。\n            if x != 0:\n                nums[write] = x\n                write += 1\n        # 读完后把剩余位置补成零，结果直接留在 nums 中。\n        for i in range(write, len(nums)):\n            nums[i] = 0",
        "plain": "原地把所有零移到末尾，同时保持非零值的相对顺序。",
        "example": {
          "input": "nums = [0, 5, 0, 2, 9]",
          "output": "nums 被改成 [5, 2, 9, 0, 0]",
          "explanation": "把零挪走后，5、2、9 的先后顺序不能改变。交的是对原数组的修改，不是新数组。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0283.move-zeroes.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "write 指向下一个该写入非零元素的位置，从 0 开始。"
          },
          {
            "line": 7,
            "text": "每读到一个非零 x，就写入 nums[write] 并前移 write，保留原顺序。"
          },
          {
            "line": 11,
            "text": "读完后把剩余位置补成零，结果直接留在 nums 中。"
          }
        ]
      },
      {
        "id": 11,
        "title": "盛最多水的容器",
        "slug": "container-with-most-water",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def maxArea(self, height):\n        # 把 l 和 r 放在两端，best 初始为 0。\n        l, r = 0, len(height) - 1\n        best = 0\n        while l < r:\n            # 当前宽度是 r - l，高度取较矮的一条，先用面积更新 best。\n            best = max(best, (r - l) * min(height[l], height[r]))\n            # 再移走矮边，因为保留它只会让宽度变小而高度上不去；指针相遇后返回 best。\n            if height[l] <= height[r]:\n                l += 1\n            else:\n                r -= 1\n        return best",
        "plain": "选两条竖线，使它们与底边围出的容器装水最多。",
        "example": {
          "input": "height = [2, 6, 3, 5]",
          "output": "10",
          "explanation": "选下标 1 和 3：相距 2 格，短边高 5，装水量是 2×5。选最外两根虽然更宽，但矮边只有 2，装不了这么多。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0011.container-with-most-water.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "把 l 和 r 放在两端，best 初始为 0。"
          },
          {
            "line": 8,
            "text": "当前宽度是 r - l，高度取较矮的一条，先用面积更新 best。"
          },
          {
            "line": 10,
            "text": "再移走矮边，因为保留它只会让宽度变小而高度上不去；指针相遇后返回 best。"
          }
        ]
      },
      {
        "id": 15,
        "title": "三数之和",
        "slug": "3sum",
        "level": "MEDIUM",
        "cost": "O(n²) 时间，O(n) 排序空间，不计结果",
        "code": "class Solution:\n    def threeSum(self, nums):\n        # 先排序，让固定一项之后可以用两个指针调节总和。\n        nums.sort()\n        ans = []\n        for i, x in enumerate(nums):\n            if x > 0:\n                break\n            # 相同的固定值只试一次；如果固定值已经大于零，后面也不用试。\n            if i and x == nums[i - 1]:\n                continue\n            l, r = i + 1, len(nums) - 1\n            while l < r:\n                # 和小于零就把 l 右移，和大于零就把 r 左移。\n                s = x + nums[l] + nums[r]\n                if s < 0:\n                    l += 1\n                elif s > 0:\n                    r -= 1\n                else:\n                    # 和为零就记录三元组；两个指针各走一步，再跳过重复值。\n                    ans.append([x, nums[l], nums[r]])\n                    l += 1\n                    r -= 1\n                    while l < r and nums[l] == nums[l - 1]:\n                        l += 1\n                    while l < r and nums[r] == nums[r + 1]:\n                        r -= 1\n        return ans",
        "plain": "从数组里拿三个不同位置的数字，要求它们加起来是 0。把所有能做到的三数组合都列出来；同样三个值换个顺序，或换用另一个相同的值，不要重复列。",
        "example": {
          "input": "nums = [-3, 1, 2, 0, -1, 1]",
          "output": "[[-3, 1, 2], [-1, 0, 1]]",
          "explanation": "这两组分别加起来都是 0；虽然数组里有两个 1，换用另一个 1 不算新的一组。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0015.3sum.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "先排序，让固定一项之后可以用两个指针调节总和。"
          },
          {
            "line": 10,
            "text": "相同的固定值只试一次；如果固定值已经大于零，后面也不用试。"
          },
          {
            "line": 15,
            "text": "和小于零就把 l 右移，和大于零就把 r 左移。"
          },
          {
            "line": 22,
            "text": "和为零就记录三元组；两个指针各走一步，再跳过重复值。"
          }
        ]
      },
      {
        "id": 42,
        "title": "接雨水",
        "slug": "trapping-rain-water",
        "level": "HARD",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def trap(self, height):\n        # 左右指针从两端向中间走，water 记录总水量。\n        left, right = 0, len(height) - 1\n        left_max = right_max = water = 0\n        while left <= right:\n            # 每轮先更新两边截至当前位置所见的最高柱。\n            left_max = max(left_max, height[left])\n            right_max = max(right_max, height[right])\n            # 如果左边最高柱更矮，右边已经有墙能挡住水，这一格就加上 left_max -\n            # height[left]。\n            if left_max <= right_max:\n                water += left_max - height[left]\n                left += 1\n            else:\n                # 另一种情况结算右格；每格只处理一次，最后返回 water。\n                water += right_max - height[right]\n                right -= 1\n        return water",
        "plain": "给出宽度均为 1 的柱子高度，求下雨后总积水量。",
        "example": {
          "input": "height = [4, 1, 2, 3]",
          "output": "3",
          "explanation": "左右墙围住的水面高 3。高度 1 的位置存 2 格，高度 2 的位置存 1 格，两端外侧没有墙，不存水。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0042.trapping-rain-water.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "左右指针从两端向中间走，water 记录总水量。"
          },
          {
            "line": 8,
            "text": "每轮先更新两边截至当前位置所见的最高柱。"
          },
          {
            "line": 12,
            "text": "如果左边最高柱更矮，右边已经有墙能挡住水，这一格就加上 left_max - height[left]。"
          },
          {
            "line": 17,
            "text": "另一种情况结算右格；每格只处理一次，最后返回 water。"
          }
        ]
      }
    ]
  },
  {
    "name": "滑动窗口",
    "questions": [
      {
        "id": 3,
        "title": "无重复字符的最长子串",
        "slug": "longest-substring-without-repeating-characters",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(字符种数) 空间",
        "code": "class Solution:\n    def lengthOfLongestSubstring(self, s):\n        # last 存每个字符最近一次出现的下标；left 是当前窗口左端。\n        last = {}\n        left = best = 0\n        for right, c in enumerate(s):\n            # 字符 c 若在窗口里出现过，就把 left 移到上次出现位置之后；max\n            # 保证左端不会倒退。\n            left = max(left, last.get(c, -1) + 1)\n            # 记下本次位置，用 right - left + 1 更新最长长度，最后返回 best。\n            last[c] = right\n            best = max(best, right - left + 1)\n        return best",
        "plain": "求字符串中不含重复字符的最长连续片段的长度。",
        "example": {
          "input": "s = \"pqqrs\"",
          "output": "3",
          "explanation": "从第二个 q 开始，qrs 连着且没有重复。p、q、r、s 虽然可这样挑出来，但中间跳了字符，不能算长度 4。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0003.longest-substring-without-repeating-characters.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "last 存每个字符最近一次出现的下标；left 是当前窗口左端。"
          },
          {
            "line": 9,
            "text": "字符 c 若在窗口里出现过，就把 left 移到上次出现位置之后；max 保证左端不会倒退。"
          },
          {
            "line": 11,
            "text": "记下本次位置，用 right - left + 1 更新最长长度，最后返回 best。"
          }
        ]
      },
      {
        "id": 438,
        "title": "找到字符串中所有字母异位词",
        "slug": "find-all-anagrams-in-a-string",
        "level": "MEDIUM",
        "cost": "O(26n+m) 时间，O(26) 空间",
        "code": "class Solution:\n    def findAnagrams(self, s, p):\n        m = len(p)\n        # need 统计 p 的字母个数，window 统计 s 当前窗口，两个数组都用 26\n        # 格。\n        need, window = [0] * 26, [0] * 26\n        for c in p:\n            need[ord(c) - 97] += 1\n        ans = []\n        for i, c in enumerate(s):\n            window[ord(c) - 97] += 1\n            # 加入新字符后，如果已经读了超过 m 个字符，就减去左边滑出去的字符。\n            if i >= m:\n                window[ord(s[i - m]) - 97] -= 1\n            # 窗口满 m 格且两张表相同就记下起点 i - m + 1，最后返回所有起点。\n            if i + 1 >= m and window == need:\n                ans.append(i - m + 1)\n        return ans",
        "plain": "找出 s 中所有和 p 互为字母异位词的连续片段起点。",
        "example": {
          "input": "s = \"abaac\"；p = \"aa\"",
          "output": "[2]",
          "explanation": "只有从下标 2 开始的两字窗口是 aa。要对上每个字母的次数，ab 或 ba 都不行。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0438.find-all-anagrams-in-a-string.html",
        "walkthrough": [
          {
            "line": 6,
            "text": "need 统计 p 的字母个数，window 统计 s 当前窗口，两个数组都用 26 格。"
          },
          {
            "line": 13,
            "text": "加入新字符后，如果已经读了超过 m 个字符，就减去左边滑出去的字符。"
          },
          {
            "line": 16,
            "text": "窗口满 m 格且两张表相同就记下起点 i - m + 1，最后返回所有起点。"
          }
        ]
      }
    ]
  },
  {
    "name": "子串",
    "questions": [
      {
        "id": 560,
        "title": "和为 K 的子数组",
        "slug": "subarray-sum-equals-k",
        "level": "MEDIUM",
        "cost": "平均 O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def subarraySum(self, nums, k):\n        # freq[0] 先记一次，代表还没读任何数，让从下标 0 开始的区间也能被数到。\n        freq = {0: 1}\n        s = ans = 0\n        for x in nums:\n            s += x\n            # 当前前缀和是 s。如果历史前缀和为 s - k，两者相减就是 k；有几个就加几个。\n            ans += freq.get(s - k, 0)\n            # 先数答案，再登记当前 s，避免把长度为零的区间也算进去。\n            freq[s] = freq.get(s, 0) + 1\n        return ans",
        "plain": "统计和恰好为 k 的非空连续子数组个数，数组可含负数。",
        "example": {
          "input": "nums = [2, -2, 2]；k = 2",
          "output": "3",
          "explanation": "两个单独的 2 各算一段，整个 [2,-2,2] 也算一段。相同数值但起点不同的段分别计数。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0560.subarray-sum-equals-k.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "freq[0] 先记一次，代表还没读任何数，让从下标 0 开始的区间也能被数到。"
          },
          {
            "line": 9,
            "text": "当前前缀和是 s。如果历史前缀和为 s - k，两者相减就是 k；有几个就加几个。"
          },
          {
            "line": 11,
            "text": "先数答案，再登记当前 s，避免把长度为零的区间也算进去。"
          }
        ]
      },
      {
        "id": 239,
        "title": "滑动窗口最大值",
        "slug": "sliding-window-maximum",
        "level": "HARD",
        "cost": "O(n) 时间，O(k) 空间",
        "code": "class Solution:\n    def maxSlidingWindow(self, nums, k):\n        from collections import deque\n        # 双端队列 q 只装下标，队首对应窗口里的最大值。\n        q, ans = deque(), []\n        for i, x in enumerate(nums):\n            # 如果队首已落在窗口左边，就先移出。\n            if q and q[0] <= i - k:\n                q.popleft()\n            # 新值 x 进来前，从队尾删掉不比它大的值：它们更早离开窗口，也不可能再当最大值。\n            while q and nums[q[-1]] <= x:\n                q.pop()\n            q.append(i)\n            # 窗口装满后，把 nums[q[0]] 加入结果；最后返回 ans。\n            if i >= k - 1:\n                ans.append(nums[q[0]])\n        return ans",
        "plain": "拿一个只能框住 k 个相邻数字的窗口，从数组左边开始，每次往右挪一格。每停一次，记下框里最大的数。按经过的先后顺序交出这些最大值。",
        "example": {
          "input": "nums = [4, 1, 6, 2, 5]；k = 3",
          "output": "[6, 6, 6]",
          "explanation": "窗口依次是 [4,1,6]、[1,6,2]、[6,2,5]，都包含 6，所以每次报告的最大值都是 6。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0239.sliding-window-maximum.html",
        "walkthrough": [
          {
            "line": 5,
            "text": "双端队列 q 只装下标，队首对应窗口里的最大值。"
          },
          {
            "line": 8,
            "text": "如果队首已落在窗口左边，就先移出。"
          },
          {
            "line": 11,
            "text": "新值 x 进来前，从队尾删掉不比它大的值：它们更早离开窗口，也不可能再当最大值。"
          },
          {
            "line": 15,
            "text": "窗口装满后，把 nums[q[0]] 加入结果；最后返回 ans。"
          }
        ]
      },
      {
        "id": 76,
        "title": "最小覆盖子串",
        "slug": "minimum-window-substring",
        "level": "HARD",
        "cost": "O(n+m) 时间，O(字符种数) 空间",
        "code": "class Solution:\n    def minWindow(self, s, t):\n        from collections import Counter\n\n        # need 记目标中每种字母需要几个；window 只数窗口里和目标有关的字母。\n        need = Counter(t)\n        if not need:\n            return ''\n        window = Counter()\n        left = satisfied = start = 0\n        length = len(s) + 1\n\n        for right, char in enumerate(s):\n            if char in need:\n                window[char] += 1\n                # right 加入字母后，个数刚好达标才给 satisfied\n                # 加一。它数的是达标的字母种类。\n                if window[char] == need[char]:\n                    satisfied += 1\n\n            # 每种字母都达标时，先记录更短的窗口，再从左侧移出一个字母。\n            while satisfied == len(need):\n                if right - left + 1 < length:\n                    start, length = left, right - left + 1\n                removed = s[left]\n                left += 1\n                if removed in need:\n                    # 移走前若正好达标，移走后就少了一种达标字母，暂停收缩\n                    if window[removed] == need[removed]:\n                        satisfied -= 1\n                    window[removed] -= 1\n\n        return s[start:start + length] if length <= len(s) else ''",
        "plain": "在 s 里圈出一小段连续字符，让 t 需要的字母都在里面。t 里某个字母出现两次，圈里也至少要有两次。找到最短的一段，实在圈不出来就交空串。",
        "example": {
          "input": "s = \"AXBAAC\"；t = \"AAC\"",
          "output": "\"AAC\"",
          "explanation": "窗口必须有两个 A 和一个 C，拿到一个 A 还不够。末尾三格刚好齐全，已经短到不能再短。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0076.minimum-window-substring.html",
        "walkthrough": [
          {
            "line": 6,
            "text": "need 记目标中每种字母需要几个；window 只数窗口里和目标有关的字母。"
          },
          {
            "line": 18,
            "text": "right 加入字母后，个数刚好达标才给 satisfied 加一。它数的是达标的字母种类。"
          },
          {
            "line": 22,
            "text": "每种字母都达标时，先记录更短的窗口，再从左侧移出一个字母。"
          },
          {
            "line": 29,
            "text": "移走前若正好达标，移走后就少了一种达标字母，暂停收缩。扫描结束后用 start 和 length 截取答案。"
          }
        ]
      }
    ]
  },
  {
    "name": "普通数组",
    "questions": [
      {
        "id": 53,
        "title": "最大子数组和",
        "slug": "maximum-subarray",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def maxSubArray(self, nums):\n        # end 记录必须以当前元素收尾的最大和，best 记录全程最大；两者先用首元素。\n        end = best = nums[0]\n        for i in range(1, len(nums)):\n            x = nums[i]\n            # 每到一个 x，要么另起一段，只取 x；要么接在上一段末尾，取 end + x。\n            end = max(x, end + x)\n            # 用本轮的 end 更新 best；返回\n            # best，才能覆盖最大的一段出现在数组中间的情况。\n            best = max(best, end)\n        return best",
        "plain": "求非空连续子数组的最大元素和。",
        "example": {
          "input": "nums = [4, -5, 3, 2, -1]",
          "output": "5",
          "explanation": "选连续的 [3,2]。不能跳过 -5 把 4 和后面的 3、2 接起来，那样就不是一段了。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0053.maximum-subarray.html",
        "variants": [
          {
            "title": "贪心：负贡献就丢掉",
            "cost": "O(n) 时间，O(1) 空间",
            "code": "class Solution:\n    def maxSubArray(self, nums):\n        # best 从真实元素起步，全是负数时也有正确答案。\n        best = nums[0]\n        total = 0\n        for x in nums:\n            total += x\n            best = max(best, total)\n            # 每轮先用 total 更新 best；如果这一段和为负，下一个数从零重新开始。\n            if total < 0:\n                total = 0\n        return best",
            "walkthrough": [
              {
                "line": 4,
                "text": "best 从真实元素起步，全是负数时也有正确答案。"
              },
              {
                "line": 10,
                "text": "每轮先用 total 更新 best；如果这一段和为负，下一个数从零重新开始。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "end 记录必须以当前元素收尾的最大和，best 记录全程最大；两者先用首元素。"
          },
          {
            "line": 8,
            "text": "每到一个 x，要么另起一段，只取 x；要么接在上一段末尾，取 end + x。"
          },
          {
            "line": 11,
            "text": "用本轮的 end 更新 best；返回 best，才能覆盖最大的一段出现在数组中间的情况。"
          }
        ]
      },
      {
        "id": 56,
        "title": "合并区间",
        "slug": "merge-intervals",
        "level": "MEDIUM",
        "cost": "O(n log n) 时间，O(n) 排序空间，不计结果",
        "code": "class Solution:\n    def merge(self, intervals):\n        # 先排序，保证后面的区间左端不会更小。\n        intervals.sort()\n        ans = []\n        for l, r in intervals:\n            # 当前 l 和结果末区间重叠时，右端取两者较大值。\n            if ans and l <= ans[-1][1]:\n                ans[-1][1] = max(ans[-1][1], r)\n            else:\n                # 不重叠就开启新区间；最后返回合并后的 ans。\n                ans.append([l, r])\n        return ans",
        "plain": "合并所有相交的闭区间，返回覆盖范围相同的一组不重叠区间。",
        "example": {
          "input": "intervals = [[5,7], [1,4], [4,6], [10,12]]",
          "output": "[[1,7], [10,12]]",
          "explanation": "[1,4] 和 [4,6] 在 4 碰到，合起来又碰到 [5,7]；[10,12] 与其它段有空隙，单独保留。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0056.merge-intervals.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "先排序，保证后面的区间左端不会更小。"
          },
          {
            "line": 8,
            "text": "当前 l 和结果末区间重叠时，右端取两者较大值。"
          },
          {
            "line": 12,
            "text": "不重叠就开启新区间；最后返回合并后的 ans。"
          }
        ]
      },
      {
        "id": 189,
        "title": "轮转数组",
        "slug": "rotate-array",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def rotate(self, nums, k):\n        n = len(nums)\n        # 轮转 n 格等于没转，只需要处理 k % n。\n        k %= n\n        # reverse 用两个指针交换两端，直到这段被原地反转。\n        def reverse(l, r):\n            while l < r:\n                nums[l], nums[r] = nums[r], nums[l]\n                l += 1\n                r -= 1\n        # 先整体翻转，把原来末尾的 k 项移到前面；接着分别翻转两段，把各段内部顺序恢复。\n        reverse(0, n - 1)\n        reverse(0, k - 1)\n        reverse(k, n - 1)",
        "plain": "将非空数组原地向右循环移动 k 位。",
        "example": {
          "input": "nums = [9, 4, 7, 2]；k = 1",
          "output": "nums 被改成 [2, 9, 4, 7]",
          "explanation": "每项向右挪一格，最右的 2 绕回最左。题目要改原数组。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0189.rotate-array.html",
        "variants": [
          {
            "title": "辅助数组：按新下标写回",
            "cost": "O(n) 时间，O(n) 空间",
            "code": "class Solution:\n    def rotate(self, nums, k):\n        # 先复制 nums，后续写回不会覆盖还没读的旧值。\n        for i, x in enumerate(nums[:]):\n            # 原下标 i 的元素写到 (i + k) % len(nums)，超过尾部会绕回前面。\n            nums[(i + k) % len(nums)] = x",
            "walkthrough": [
              {
                "line": 4,
                "text": "先复制 nums，后续写回不会覆盖还没读的旧值。"
              },
              {
                "line": 6,
                "text": "原下标 i 的元素写到 (i + k) % len(nums)，超过尾部会绕回前面。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 5,
            "text": "轮转 n 格等于没转，只需要处理 k % n。"
          },
          {
            "line": 7,
            "text": "reverse 用两个指针交换两端，直到这段被原地反转。"
          },
          {
            "line": 13,
            "text": "先整体翻转，把原来末尾的 k 项移到前面；接着分别翻转两段，把各段内部顺序恢复。"
          }
        ]
      },
      {
        "id": 238,
        "title": "除了自身以外数组的乘积",
        "slug": "product-of-array-except-self",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(1) 空间，不计结果",
        "code": "class Solution:\n    def productExceptSelf(self, nums):\n        ans = [1] * len(nums)\n        # left 和 right 都从 1 开始，分别累计来自左侧和右侧的乘积。\n        left = right = 1\n        for i, x in enumerate(nums):\n            # 从左向右先写入 left，再乘上当前数，因此 ans[i] 不包含 nums[i]。\n            ans[i] = left\n            left *= x\n        for i in range(len(nums) - 1, -1, -1):\n            # 从右向左先把右侧乘积乘入答案，再更新 right；两部分合起来正好排除了当前位置。\n            ans[i] *= right\n            right *= nums[i]\n        return ans",
        "plain": "对每个位置求其余元素的乘积，不能使用除法，要求线性时间。",
        "example": {
          "input": "nums = [2, 0, 5]",
          "output": "[0, 10, 0]",
          "explanation": "计算第 1 格（值为 0）时把它自己拿掉，所以是 2×5；计算另外两格时都还乘到 0。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0238.product-of-array-except-self.html",
        "walkthrough": [
          {
            "line": 5,
            "text": "left 和 right 都从 1 开始，分别累计来自左侧和右侧的乘积。"
          },
          {
            "line": 8,
            "text": "从左向右先写入 left，再乘上当前数，因此 ans[i] 不包含 nums[i]。"
          },
          {
            "line": 12,
            "text": "从右向左先把右侧乘积乘入答案，再更新 right；两部分合起来正好排除了当前位置。"
          }
        ]
      },
      {
        "id": 41,
        "title": "缺失的第一个正数",
        "slug": "first-missing-positive",
        "level": "HARD",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def firstMissingPositive(self, nums):\n        # 答案只可能在 1 到 n + 1，把能放回数组的数 x 统一放进下标 x - 1。\n        n = len(nums)\n        for i in range(n):\n            # 当前值合法且目标格还没放这个值时就交换，继续检查新换来的值；同值不再换，防止卡住。\n            while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:\n                j = nums[i] - 1\n                nums[i], nums[j] = nums[j], nums[i]\n        # 按 1 到 n 检查，返回第一个没归位的数；都归位就返回 n + 1。\n        for i, x in enumerate(nums, 1):\n            if i != x:\n                return i\n        return n + 1",
        "plain": "求无序数组里缺失的最小正整数，要求线性时间和常量额外空间。",
        "example": {
          "input": "nums = [2, -4, 1, 5]",
          "output": "3",
          "explanation": "从 1 开始数，1 和 2 都有，3 第一个缺席。负数无关，后面的 5 也改变不了答案。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0041.first-missing-positive.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "答案只可能在 1 到 n + 1，把能放回数组的数 x 统一放进下标 x - 1。"
          },
          {
            "line": 7,
            "text": "当前值合法且目标格还没放这个值时就交换，继续检查新换来的值；同值不再换，防止卡住。"
          },
          {
            "line": 11,
            "text": "按 1 到 n 检查，返回第一个没归位的数；都归位就返回 n + 1。"
          }
        ]
      }
    ]
  },
  {
    "name": "矩阵",
    "questions": [
      {
        "id": 73,
        "title": "矩阵置零",
        "slug": "set-matrix-zeroes",
        "level": "MEDIUM",
        "cost": "O(mn) 时间，O(1) 空间",
        "code": "class Solution:\n    def setZeroes(self, matrix):\n        m, n = len(matrix), len(matrix[0])\n        # 先记原来的首行、首列有没有零，因为接下来这两处还要当记事板。\n        row = any(x == 0 for x in matrix[0])\n        col = any(r[0] == 0 for r in matrix)\n        for i in range(1, m):\n            for j in range(1, n):\n                # 发现内部的零，就把它那一行的行首和那一列的列首置零。\n                if matrix[i][j] == 0:\n                    matrix[i][0] = matrix[0][j] = 0\n        for i in range(1, m):\n            for j in range(1, n):\n                # 再按行首和列首的标记把内部格子置零。\n                if matrix[i][0] == 0 or matrix[0][j] == 0:\n                    matrix[i][j] = 0\n        # 最后根据原来的 row、col 决定是否清空首行和首列。\n        if row:\n            for j in range(n):\n                matrix[0][j] = 0\n        if col:\n            for i in range(m):\n                matrix[i][0] = 0",
        "plain": "若矩阵某个值为零，将它所在的行和列原地全部置零。",
        "example": {
          "input": "matrix = [[7,0,4], [1,2,8]]",
          "output": "matrix 被改成 [[0,0,0], [1,0,8]]",
          "explanation": "原来的 0 在第 0 行、第 1 列，只把这两条线清零。新产生的 0 不会让其他行列再清零。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0073.set-matrix-zeroes.html",
        "walkthrough": [
          {
            "line": 5,
            "text": "先记原来的首行、首列有没有零，因为接下来这两处还要当记事板。"
          },
          {
            "line": 10,
            "text": "发现内部的零，就把它那一行的行首和那一列的列首置零。"
          },
          {
            "line": 15,
            "text": "再按行首和列首的标记把内部格子置零。"
          },
          {
            "line": 18,
            "text": "最后根据原来的 row、col 决定是否清空首行和首列。"
          }
        ]
      },
      {
        "id": 54,
        "title": "螺旋矩阵",
        "slug": "spiral-matrix",
        "level": "MEDIUM",
        "cost": "O(mn) 时间，O(1) 空间，不计结果",
        "code": "class Solution:\n    def spiralOrder(self, matrix):\n        # 四个边界圈住还没读的矩阵。\n        t, b, l, r = 0, len(matrix) - 1, 0, len(matrix[0]) - 1\n        ans = []\n        while t <= b and l <= r:\n            # 先读顶边并下移 t，再读右边并左移 r。\n            for j in range(l, r + 1):\n                ans.append(matrix[t][j])\n            t += 1\n            for i in range(t, b + 1):\n                ans.append(matrix[i][r])\n            r -= 1\n            # 如果还有行才读底边，有列才读左边，避免最后一行或一列被读两遍。\n            if t <= b:\n                for j in range(r, l - 1, -1):\n                    ans.append(matrix[b][j])\n                b -= 1\n            if l <= r:\n                for i in range(b, t - 1, -1):\n                    ans.append(matrix[i][l])\n                l += 1\n        # 每读一边就向内收一格；边界交错时返回顺序列表。\n        return ans",
        "plain": "从矩阵左上角出发，按顺时针螺旋顺序返回所有元素。",
        "example": {
          "input": "matrix = [[2,4,6], [8,9,1]]",
          "output": "[2, 4, 6, 1, 9, 8]",
          "explanation": "从左上向右读完上边，再往下到右下角，沿底边向左读，所有格子只走一次。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0054.spiral-matrix.html",
        "variants": [
          {
            "title": "逐圈模拟：每边走到拐角前",
            "cost": "O(mn) 时间，O(1) 额外空间，不计结果",
            "code": "class Solution:\n    def spiralOrder(self, matrix):\n        m, n = len(matrix), len(matrix[0])\n        ans = []\n        # 第 d 圈依次向右、下、左、上读；每条边不取终点，把角交给下一条边。\n        for d in range(min(m, n) // 2):\n            b, r = m - 1 - d, n - 1 - d\n            ans.extend(matrix[d][j] for j in range(d, r))\n            ans.extend(matrix[i][r] for i in range(d, b))\n            ans.extend(matrix[b][j] for j in range(r, d, -1))\n            ans.extend(matrix[i][d] for i in range(b, d, -1))\n        d = min(m, n) // 2\n        # 完整圈读完后若还剩一行或一列，单独把剩余的值补进结果。\n        if 2 * d < m and 2 * d < n:\n            if m <= n:\n                ans.extend(matrix[d][j] for j in range(d, n - d))\n            else:\n                ans.extend(matrix[i][d] for i in range(d, m - d))\n        return ans",
            "walkthrough": [
              {
                "line": 6,
                "text": "第 d 圈依次向右、下、左、上读；每条边不取终点，把角交给下一条边。"
              },
              {
                "line": 14,
                "text": "完整圈读完后若还剩一行或一列，单独把剩余的值补进结果。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "四个边界圈住还没读的矩阵。"
          },
          {
            "line": 8,
            "text": "先读顶边并下移 t，再读右边并左移 r。"
          },
          {
            "line": 15,
            "text": "如果还有行才读底边，有列才读左边，避免最后一行或一列被读两遍。"
          },
          {
            "line": 24,
            "text": "每读一边就向内收一格；边界交错时返回顺序列表。"
          }
        ]
      },
      {
        "id": 48,
        "title": "旋转图像",
        "slug": "rotate-image",
        "level": "MEDIUM",
        "cost": "O(n²) 时间，O(1) 空间",
        "code": "class Solution:\n    def rotate(self, matrix):\n        # 只枚举主对角线下方的格子，与对称格交换，避免一对格子换两次。\n        for i in range(len(matrix)):\n            for j in range(i):\n                matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]\n        for row in matrix:\n            # 转置后反转每行，原来的第 i 行第 j 列就会到第 j 行、第 n - 1 - i\n            # 列，直接改好 matrix\n            row.reverse()",
        "plain": "把方阵原地顺时针旋转 90 度。",
        "example": {
          "input": "matrix = [[2,7], [4,9]]",
          "output": "matrix 被改成 [[4,2], [9,7]]",
          "explanation": "顺时针转四分之一圈，原左下角的 4 到左上，原左上角的 2 到右上。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0048.rotate-image.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "只枚举主对角线下方的格子，与对称格交换，避免一对格子换两次。"
          },
          {
            "line": 10,
            "text": "转置后反转每行，原来的第 i 行第 j 列就会到第 j 行、第 n - 1 - i 列，直接改好 matrix。"
          }
        ]
      },
      {
        "id": 240,
        "title": "搜索二维矩阵 II",
        "slug": "search-a-2d-matrix-ii",
        "level": "MEDIUM",
        "cost": "O(m+n) 时间，O(1) 空间",
        "code": "class Solution:\n    def searchMatrix(self, matrix, target):\n        # 从右上角开始：当前位置是这一行剩余部分的最大值，也是这一列剩余部分的最小值。\n        i, j = 0, len(matrix[0]) - 1\n        while i < len(matrix) and j >= 0:\n            x = matrix[i][j]\n            # 匹配 target 就返回 True；如果 x 更大，就左移丢掉这一列。\n            if x == target:\n                return True\n            if x > target:\n                j -= 1\n            else:\n                # 如果 x 更小，就下移丢掉这一行；越界仍没找到就返回 False。\n                i += 1\n        return False",
        "plain": "在每行、每列都升序的矩阵里判断目标值是否存在。",
        "example": {
          "input": "matrix = [[1,6,9], [3,7,14]]；target = 7",
          "output": "True",
          "explanation": "7 在第 1 行第 1 列，所以只需回答「找得到」。行和列各自有序，但把每行依次拼起来不一定有序。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0240.search-a-2d-matrix-ii.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "从右上角开始：当前位置是这一行剩余部分的最大值，也是这一列剩余部分的最小值。"
          },
          {
            "line": 8,
            "text": "匹配 target 就返回 True；如果 x 更大，就左移丢掉这一列。"
          },
          {
            "line": 14,
            "text": "如果 x 更小，就下移丢掉这一行；越界仍没找到就返回 False。"
          }
        ]
      }
    ]
  },
  {
    "name": "链表",
    "questions": [
      {
        "id": 160,
        "title": "相交链表",
        "slug": "intersection-of-two-linked-lists",
        "level": "EASY",
        "cost": "O(m+n) 时间，O(1) 空间",
        "code": "class Solution:\n    def getIntersectionNode(self, headA, headB):\n        # a、b 分别从 A、B 的表头出发；比较的是不是同一个节点。\n        a, b = headA, headB\n        while a is not b:\n            # 每次各走一步。指针走到空后改走另一条链，补上两条链的长度差。\n            a = headB if a is None else a.next\n            b = headA if b is None else b.next\n        # 循环停下时，两指针或在交点相遇，或都为空。\n        return a",
        "plain": "想象两条单向链有可能从某个节点开始共用同一条尾巴。找出它们第一次合流的节点；如果两条链根本没合流，就返回空。",
        "example": {
          "input": "A：2 → 8 → 6；B：9 → 4 → 同一个 8 → 同一个 6",
          "output": "值为 8 的共享节点",
          "explanation": "两条链到 8 时汇成同一条尾巴。若只是各有一个值为 8 的节点、实际是两个对象，就不算交会。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0160.intersection-of-two-linked-lists.html",
        "variants": [
          {
            "title": "哈希集合：存第一条链的节点",
            "cost": "O(m+n) 时间，O(m) 空间",
            "code": "class Solution:\n    def getIntersectionNode(self, headA, headB):\n        # 第一遍把 A 链里的节点本身放入 seen。\n        seen = set()\n        while headA:\n            seen.add(headA)\n            headA = headA.next\n        # 从 B 链头开始找，碰到第一个在 seen 里的节点就是交点；找不到返回空。\n        while headB and headB not in seen:\n            headB = headB.next\n        return headB",
            "walkthrough": [
              {
                "line": 4,
                "text": "第一遍把 A 链里的节点本身放入 seen。"
              },
              {
                "line": 9,
                "text": "从 B 链头开始找，碰到第一个在 seen 里的节点就是交点；找不到返回空。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "a、b 分别从 A、B 的表头出发；比较的是不是同一个节点。"
          },
          {
            "line": 7,
            "text": "每次各走一步。指针走到空后改走另一条链，补上两条链的长度差。"
          },
          {
            "line": 10,
            "text": "循环停下时，两指针或在交点相遇，或都为空。"
          }
        ]
      },
      {
        "id": 206,
        "title": "反转链表",
        "slug": "reverse-linked-list",
        "level": "EASY",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def reverseList(self, head):\n        # prev 是已经反转好的链头，起初为空。\n        prev = None\n        while head:\n            # 先保存原后继 nxt，再把当前节点的 next 改指向 prev。\n            nxt = head.next\n            head.next = prev\n            # 当前节点成为新的 prev，head 转去处理 nxt；原链走完就返回 prev。\n            prev, head = head, nxt\n        return prev",
        "plain": "反转单链表并返回新头节点。",
        "example": {
          "input": "head：4 → 7 → 2",
          "output": "2 → 7 → 4",
          "explanation": "把每根箭头反过来。原尾节点 2 变成新头，原头 4 现在是尾节点。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0206.reverse-linked-list.html",
        "variants": [
          {
            "title": "递归返回新的链头",
            "cost": "O(n) 时间，O(n) 递归栈空间",
            "code": "class Solution:\n    def reverseList(self, head):\n        # 空链或单节点不用反转。\n        if not head or not head.next:\n            return head\n        second = head.next\n        # 先递归反转后半段；second 现在是那段的尾部。\n        new_head = self.reverseList(second)\n        # 让 second 指回当前节点，清掉当前节点的旧后继，返回递归得到的新头。\n        second.next = head\n        head.next = None\n        return new_head",
            "walkthrough": [
              {
                "line": 4,
                "text": "空链或单节点不用反转。"
              },
              {
                "line": 8,
                "text": "先递归反转后半段；second 现在是那段的尾部。"
              },
              {
                "line": 10,
                "text": "让 second 指回当前节点，清掉当前节点的旧后继，返回递归得到的新头。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "prev 是已经反转好的链头，起初为空。"
          },
          {
            "line": 7,
            "text": "先保存原后继 nxt，再把当前节点的 next 改指向 prev。"
          },
          {
            "line": 10,
            "text": "当前节点成为新的 prev，head 转去处理 nxt；原链走完就返回 prev。"
          }
        ]
      },
      {
        "id": 234,
        "title": "回文链表",
        "slug": "palindrome-linked-list",
        "level": "EASY",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def isPalindrome(self, head):\n        # 先顺着 next 把节点值存到列表里，方便从两端读取。\n        values = []\n        while head:\n            values.append(head.val)\n            head = head.next\n\n        # 分别从两端开始比较，不同就立刻返回 False。\n        left, right = 0, len(values) - 1\n        while left < right:\n            if values[left] != values[right]:\n                return False\n            left += 1\n            right -= 1\n        # 每次向中间靠一格；所有成对的值都相等就返回 True。\n        return True",
        "plain": "判断链表的值从前往后和从后往前读是否相同。",
        "example": {
          "input": "head：5 → 2 → 8 → 2 → 5",
          "output": "True",
          "explanation": "反向读还是 5、2、8、2、5。中间那个 8 不需要找另一项与它配对。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0234.palindrome-linked-list.html",
        "variants": [
          {
            "title": "快慢指针 + 反转后半链",
            "cost": "O(n) 时间，O(1) 空间",
            "code": "class Solution:\n    def isPalindrome(self, head):\n        if not head:\n            return True\n\n        # 反转函数逐个改写 next，并返回反转段的新头。\n        def reverse(node):\n            previous = None\n            while node:\n                after = node.next\n                node.next = previous\n                previous, node = node, after\n            return previous\n\n        # 用快慢指针找前半段的末尾，再反转后半段。\n        middle = fast = head\n        while fast.next and fast.next.next:\n            middle, fast = middle.next, fast.next.next\n\n        tail = reverse(middle.next)\n        left, right = head, tail\n        equal = True\n        # 只对比后半段长度的节点；即使不匹配，也先把后半链翻回原样再返回。\n        while right:\n            if left.val != right.val:\n                equal = False\n                break\n            left, right = left.next, right.next\n\n        middle.next = reverse(tail)\n        return equal",
            "walkthrough": [
              {
                "line": 7,
                "text": "反转函数逐个改写 next，并返回反转段的新头。"
              },
              {
                "line": 16,
                "text": "用快慢指针找前半段的末尾，再反转后半段。"
              },
              {
                "line": 24,
                "text": "只对比后半段长度的节点；即使不匹配，也先把后半链翻回原样再返回。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "先顺着 next 把节点值存到列表里，方便从两端读取。"
          },
          {
            "line": 10,
            "text": "分别从两端开始比较，不同就立刻返回 False。"
          },
          {
            "line": 17,
            "text": "每次向中间靠一格；所有成对的值都相等就返回 True。"
          }
        ]
      },
      {
        "id": 141,
        "title": "环形链表",
        "slug": "linked-list-cycle",
        "level": "EASY",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def hasCycle(self, head):\n        # 两个指针都从 head 开始。while 先检查 fast 还能不能走两步。\n        slow = fast = head\n        while fast and fast.next:\n            # slow 走一步、fast 走两步；在环里快指针每轮多追一个节点。\n            slow, fast = slow.next, fast.next.next\n            # 指到同一个节点就返回 True；快指针先走到末尾说明无环。\n            if slow is fast:\n                return True\n        return False",
        "plain": "判断顺着链表的 next 走是否会重复到达同一节点。",
        "example": {
          "input": "链条是 8 → 3 → 1，但 1 的 next 指回节点 3",
          "output": "True",
          "explanation": "沿箭头会走 8、3、1、3、1……，永远到不了空。出现相同的数值本身不算有环。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0141.linked-list-cycle.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "两个指针都从 head 开始。while 先检查 fast 还能不能走两步。"
          },
          {
            "line": 7,
            "text": "slow 走一步、fast 走两步；在环里快指针每轮多追一个节点。"
          },
          {
            "line": 9,
            "text": "指到同一个节点就返回 True；快指针先走到末尾说明无环。"
          }
        ]
      },
      {
        "id": 142,
        "title": "环形链表 II",
        "slug": "linked-list-cycle-ii",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def detectCycle(self, head):\n        # 先让 slow 走一步、fast 走两步，直到相遇；能走到空则无环。\n        slow = fast = head\n        while fast and fast.next:\n            slow, fast = slow.next, fast.next.next\n            if slow is fast:\n                # 相遇后，从链头的 head 和相遇处的 slow 改成每次各走一步。\n                while head is not slow:\n                    head, slow = head.next, slow.next\n                # 两指针再碰面时正好是环的入口，返回这个节点。\n                return head\n        return None",
        "plain": "若链表有环，返回进入环的第一个节点；否则返回 None。",
        "example": {
          "input": "链条是 4 → 9 → 6 → 2，但 2 的 next 指回节点 9",
          "output": "值为 9 的节点（下标 1）",
          "explanation": "先走完入环前的 4，再踏进 9 → 6 → 2 → 9。要交入口节点本身，不是返回下标或数字 9。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0142.linked-list-cycle-ii.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "先让 slow 走一步、fast 走两步，直到相遇；能走到空则无环。"
          },
          {
            "line": 9,
            "text": "相遇后，从链头的 head 和相遇处的 slow 改成每次各走一步。"
          },
          {
            "line": 12,
            "text": "两指针再碰面时正好是环的入口，返回这个节点。"
          }
        ]
      },
      {
        "id": 21,
        "title": "合并两个有序链表",
        "slug": "merge-two-sorted-lists",
        "level": "EASY",
        "cost": "O(m+n) 时间，O(1) 空间",
        "code": "class Solution:\n    def mergeTwoLists(self, list1, list2):\n        # dummy 是便于接链的占位头，tail 指向结果链当前的最后一个节点。\n        dummy = tail = ListNode(0)\n        while list1 and list2:\n            # 两条链都有节点时，接入较小的头节点，并推进那一条链。\n            if list1.val <= list2.val:\n                tail.next, list1 = list1, list1.next\n            else:\n                tail.next, list2 = list2, list2.next\n            tail = tail.next\n        # 一条链用完后，另一条的剩余节点可以整体接上；返回 dummy.next。\n        tail.next = list1 or list2\n        return dummy.next",
        "plain": "把两条升序链表合成一条升序链表。",
        "example": {
          "input": "list1：2 → 5 → 9；list2：1 → 5 → 8",
          "output": "1 → 2 → 5 → 5 → 8 → 9",
          "explanation": "把两串接成整体有序的一串。两条链各有一个 5，两个都要保留。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0021.merge-two-sorted-lists.html",
        "variants": [
          {
            "title": "递归归并",
            "cost": "O(m+n) 时间，O(m+n) 递归栈空间",
            "code": "class Solution:\n    def mergeTwoLists(self, list1, list2):\n        # 一条链空了就直接返回另一条。\n        if not list1 or not list2:\n            # 让较小头指向递归的结果，返回本层链头。\n            return list1 or list2\n        # 把较小头放到 list1，再递归合并它余下的部分和 list2。\n        if list1.val > list2.val:\n            list1, list2 = list2, list1\n        list1.next = self.mergeTwoLists(list1.next, list2)\n        return list1",
            "walkthrough": [
              {
                "line": 4,
                "text": "一条链空了就直接返回另一条。"
              },
              {
                "line": 8,
                "text": "把较小头放到 list1，再递归合并它余下的部分和 list2。"
              },
              {
                "line": 6,
                "text": "让较小头指向递归的结果，返回本层链头。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "dummy 是便于接链的占位头，tail 指向结果链当前的最后一个节点。"
          },
          {
            "line": 7,
            "text": "两条链都有节点时，接入较小的头节点，并推进那一条链。"
          },
          {
            "line": 13,
            "text": "一条链用完后，另一条的剩余节点可以整体接上；返回 dummy.next。"
          }
        ]
      },
      {
        "id": 2,
        "title": "两数相加",
        "slug": "add-two-numbers",
        "level": "MEDIUM",
        "cost": "O(m+n) 时间，O(1) 空间，不计新链表",
        "code": "class Solution:\n    def addTwoNumbers(self, l1, l2):\n        dummy = tail = ListNode(0)\n        # 从个位开始加，carry 初始为零，dummy 负责接住结果链。\n        carry = 0\n        while l1 or l2 or carry:\n            # 每轮加上两链当前的数字（没有就加零），用过的指针往前走。\n            total = carry\n            if l1:\n                total += l1.val\n                l1 = l1.next\n            if l2:\n                total += l2.val\n                l2 = l2.next\n            # 把 total 除以 10，商是新进位，余数是当前位；用余数建节点。\n            carry, digit = divmod(total, 10)\n            tail.next = ListNode(digit)\n            tail = tail.next\n        # 两链用完也要处理最后一个进位；循环结束后跳过占位节点返回答案。\n        return dummy.next",
        "plain": "两条链表按个位到高位存储两个非负整数；用同样格式返回它们的和。",
        "example": {
          "input": "l1：7 → 2；l2：8 → 4",
          "output": "5 → 7",
          "explanation": "链表第一位是个位，所以题目在算 27+48=75。结果仍从个位开始，先放 5，再放 7。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0002.add-two-numbers.html",
        "walkthrough": [
          {
            "line": 5,
            "text": "从个位开始加，carry 初始为零，dummy 负责接住结果链。"
          },
          {
            "line": 8,
            "text": "每轮加上两链当前的数字（没有就加零），用过的指针往前走。"
          },
          {
            "line": 16,
            "text": "把 total 除以 10，商是新进位，余数是当前位；用余数建节点。"
          },
          {
            "line": 20,
            "text": "两链用完也要处理最后一个进位；循环结束后跳过占位节点返回答案。"
          }
        ]
      },
      {
        "id": 19,
        "title": "删除链表的倒数第 N 个结点",
        "slug": "remove-nth-node-from-end-of-list",
        "level": "MEDIUM",
        "cost": "O(链表长度) 时间，O(1) 空间",
        "code": "class Solution:\n    def removeNthFromEnd(self, head, n):\n        dummy = ListNode(0, head)\n        # 两指针都从占位头出发，fast 先走 n 步。\n        slow = fast = dummy\n        for _ in range(n):\n            fast = fast.next\n        # 快慢一起走，快指针停在末尾时，slow 正好在要删除的节点前。\n        while fast.next:\n            slow, fast = slow.next, fast.next\n        # 让 slow 直接指向下下个节点；返回 dummy.next，删除原表头也适用。\n        slow.next = slow.next.next\n        return dummy.next",
        "plain": "删除链表倒数第 n 个节点并返回头。",
        "example": {
          "input": "head：4 → 8 → 3 → 6；n = 3",
          "output": "4 → 3 → 6",
          "explanation": "从尾巴数：6 是第 1 个、3 是第 2 个、8 是第 3 个。把 8 摘掉，4 直接连 3。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0019.remove-nth-node-from-end-of-list.html",
        "walkthrough": [
          {
            "line": 5,
            "text": "两指针都从占位头出发，fast 先走 n 步。"
          },
          {
            "line": 9,
            "text": "快慢一起走，快指针停在末尾时，slow 正好在要删除的节点前。"
          },
          {
            "line": 12,
            "text": "让 slow 直接指向下下个节点；返回 dummy.next，删除原表头也适用。"
          }
        ]
      },
      {
        "id": 24,
        "title": "两两交换链表中的节点",
        "slug": "swap-nodes-in-pairs",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def swapPairs(self, head):\n        # prev 指向每对节点的前一个位置，第一对前面是占位头。\n        dummy = prev = ListNode(0, head)\n        while prev.next and prev.next.next:\n            # 拿到相邻的 a 和 b。先让 a 越过 b，再把 b 接回 a，最后让 prev 指向\n            # b。\n            a, b = prev.next, prev.next.next\n            a.next = b.next\n            b.next = a\n            prev.next = b\n            # 交换后 a 在这对的末尾，把它当下一对的前驱；剩一个节点时不动它。\n            prev = a\n        return dummy.next",
        "plain": "每两个相邻节点交换位置，末尾落单的节点保留。",
        "example": {
          "input": "head：9 → 2 → 5 → 4 → 7",
          "output": "2 → 9 → 4 → 5 → 7",
          "explanation": "第一对 9 和 2 交换位置，第二对 5 和 4 交换位置；7 落单就不动。交换的是节点本身。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0024.swap-nodes-in-pairs.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "prev 指向每对节点的前一个位置，第一对前面是占位头。"
          },
          {
            "line": 8,
            "text": "拿到相邻的 a 和 b。先让 a 越过 b，再把 b 接回 a，最后让 prev 指向 b。"
          },
          {
            "line": 13,
            "text": "交换后 a 在这对的末尾，把它当下一对的前驱；剩一个节点时不动它。"
          }
        ]
      },
      {
        "id": 25,
        "title": "K 个一组翻转链表",
        "slug": "reverse-nodes-in-k-group",
        "level": "HARD",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def reverseKGroup(self, head, k):\n        dummy = before = ListNode(0, head)\n        while True:\n            # before 是本组前驱；尝试找到第 k 个节点，不够就原样保留剩下部分。\n            end = before\n            for _ in range(k):\n                end = end.next\n                if end is None:\n                    return dummy.next\n            after, first = end.next, before.next\n            # 把组后节点当作初始前驱，反转时就能直接接上后段。\n            prev, cur = after, first\n            while cur is not after:\n                nxt = cur.next\n                cur.next = prev\n                prev, cur = cur, nxt\n            # 旧尾变组头，旧头 first 变下一组的前驱。\n            before.next = end\n            before = first",
        "plain": "每 k 个节点翻转一次，不足 k 个的末尾节点保持原顺序。",
        "example": {
          "input": "head：8 → 4 → 2 → 6 → 9；k = 3",
          "output": "2 → 4 → 8 → 6 → 9",
          "explanation": "前三个是一整组，要倒过来；最后两个凑不够三个，所以仍是 6 在 9 前面。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0025.reverse-nodes-in-k-group.html",
        "variants": [
          {
            "title": "递归：翻好一组再接上后续各组",
            "code": "class Solution:\n    def reverseKGroup(self, head, k):\n        if k == 1:\n            return head\n        # 先从 head 向后数 k 个节点；不够一组就直接返回这段原链。\n        end = head\n        for _ in range(k):\n            if not end:\n                return head\n            end = end.next\n        # end 是组后第一个节点。只反转 head 到 end 之前的节点，prev\n        # 最后是这一组的新头。\n        prev, node = None, head\n        while node is not end:\n            after = node.next\n            node.next = prev\n            prev, node = node, after\n        # 旧头变成组尾，把它接到递归翻好的后续各组上；返回 prev。\n        head.next = self.reverseKGroup(end, k)\n        return prev",
            "cost": "O(n) 时间，O(n/k) 递归栈空间 深度过大时用主代码。",
            "walkthrough": [
              {
                "line": 6,
                "text": "先从 head 向后数 k 个节点；不够一组就直接返回这段原链。"
              },
              {
                "line": 13,
                "text": "end 是组后第一个节点。只反转 head 到 end 之前的节点，prev 最后是这一组的新头。"
              },
              {
                "line": 19,
                "text": "旧头变成组尾，把它接到递归翻好的后续各组上；返回 prev。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 6,
            "text": "before 是本组前驱；尝试找到第 k 个节点，不够就原样保留剩下部分。"
          },
          {
            "line": 13,
            "text": "把组后节点当作初始前驱，反转时就能直接接上后段。"
          },
          {
            "line": 19,
            "text": "旧尾变组头，旧头 first 变下一组的前驱。"
          }
        ],
        "codeNote": "主解法用循环逐组翻转，完整流程与递归版对应，长链也不会耗尽调用栈。"
      },
      {
        "id": 138,
        "title": "随机链表的复制",
        "slug": "copy-list-with-random-pointer",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def copyRandomList(self, head):\n        # 字典由旧节点找到新节点；把空节点也映射到空，后面可以统一查。\n        copies = {None: None}\n        cur = head\n        while cur:\n            # 第一遍只复制每个节点的值，先把所有新节点建齐。\n            copies[cur] = Node(cur.val)\n            cur = cur.next\n        cur = head\n        while cur:\n            # 第二遍查字典接上新链的 next 和 random；最后取旧表头对应的新表头。\n            copies[cur].next = copies[cur.next]\n            copies[cur].random = copies[cur.random]\n            cur = cur.next\n        return copies[head]",
        "plain": "深复制带 next 和 random 指针的链表，新链表的指针不能指回旧节点。",
        "example": {
          "input": "原链 A(4) → B(9)；A.random 指 B，B.random 指自己",
          "output": "复制链 A′(4) → B′(9)，A′.random 指 B′，B′.random 指 B′",
          "explanation": "新节点保留同样的值和指向关系，但不能把任何箭头接回原来的 A 或 B。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0138.copy-list-with-random-pointer.html",
        "variants": [
          {
            "title": "交织原链和复制链",
            "cost": "O(n) 时间，O(1) 额外空间，不计新链",
            "code": "class Solution:\n    def copyRandomList(self, head):\n        if not head:\n            return None\n        old = head\n        while old:\n            # 给每个旧节点在正后方插一份副本。\n            old.next = Node(old.val, old.next)\n            old = old.next.next\n        old = head\n        while old:\n            clone = old.next\n            if old.random:\n                # 旧节点的随机目标后面就是它的副本，直接赋给 clone.random。\n                clone.random = old.random.next\n            old = clone.next\n        # 记录复制链起点，再逐个把两条链拆开，还原旧链并接好新链。\n        old, result = head, head.next\n        while old:\n            clone = old.next\n            old.next = clone.next\n            old = old.next\n            clone.next = old.next if old else None\n        return result",
            "walkthrough": [
              {
                "line": 8,
                "text": "给每个旧节点在正后方插一份副本。"
              },
              {
                "line": 15,
                "text": "旧节点的随机目标后面就是它的副本，直接赋给 clone.random。"
              },
              {
                "line": 18,
                "text": "记录复制链起点，再逐个把两条链拆开，还原旧链并接好新链。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "字典由旧节点找到新节点；把空节点也映射到空，后面可以统一查。"
          },
          {
            "line": 8,
            "text": "第一遍只复制每个节点的值，先把所有新节点建齐。"
          },
          {
            "line": 13,
            "text": "第二遍查字典接上新链的 next 和 random；最后取旧表头对应的新表头。"
          }
        ]
      },
      {
        "id": 148,
        "title": "排序链表",
        "slug": "sort-list",
        "level": "MEDIUM",
        "cost": "O(n log n) 时间，O(log n) 递归栈空间",
        "code": "class Solution:\n    def sortList(self, head):\n        # 空链或单节点已经有序，直接返回。\n        if not head or not head.next:\n            return head\n        # 快慢指针找中间；用 slow.next 找到右半开头后断开，再分别递归排序。\n        slow, fast = head, head.next\n        while fast and fast.next:\n            slow, fast = slow.next, fast.next.next\n        right = slow.next\n        slow.next = None\n        a, b = self.sortList(head), self.sortList(right)\n        dummy = tail = ListNode()\n        # 从两条有序链取出较小节点接到 tail；一边耗尽后，把另一边整体接上。\n        while a and b:\n            if b.val < a.val:\n                a, b = b, a\n            tail.next, a = a, a.next\n            tail = tail.next\n        tail.next = a or b\n        # 跳过辅助头 dummy，返回这次归并的结果。\n        return dummy.next",
        "plain": "把单链表按节点值升序排序。",
        "example": {
          "input": "head：7 → 2 → 7 → 1",
          "output": "1 → 2 → 7 → 7",
          "explanation": "排序的是链表节点。两个值为 7 的节点都保留，返回排序后第一个节点。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0148.sort-list.html",
        "variants": [
          {
            "title": "自底向上归并：逐轮扩大链段",
            "code": "class Solution:\n    def sortList(self, head):\n        # 先数链长，width 从 1 开始。\n        n, cur = 0, head\n        while cur:\n            n += 1\n            cur = cur.next\n        # cut 在最多 size 个节点后断开，返回余下链的开头。\n        def cut(node, size):\n            if not node:\n                return None\n            for _ in range(size - 1):\n                if not node.next:\n                    break\n                node = node.next\n            rest = node.next\n            node.next = None\n            return rest\n        dummy, width = ListNode(0, head), 1\n        while width < n:\n            tail, cur = dummy, dummy.next\n            while cur:\n                # 每次切两段并从较小头开始归并，接回本轮结果；扫完后 width 翻倍，直到整链有序。\n                a = cur\n                b = cut(a, width)\n                cur = cut(b, width)\n                while a and b:\n                    if a.val <= b.val:\n                        tail.next, a = a, a.next\n                    else:\n                        tail.next, b = b, b.next\n                    tail = tail.next\n                tail.next = a or b\n                while tail.next:\n                    tail = tail.next\n            width *= 2\n        return dummy.next",
            "cost": "O(n log n) 时间，O(1) 空间",
            "walkthrough": [
              {
                "line": 4,
                "text": "先数链长，width 从 1 开始。"
              },
              {
                "line": 9,
                "text": "cut 在最多 size 个节点后断开，返回余下链的开头。"
              },
              {
                "line": 24,
                "text": "每次切两段并从较小头开始归并，接回本轮结果；扫完后 width 翻倍，直到整链有序。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "空链或单节点已经有序，直接返回。"
          },
          {
            "line": 7,
            "text": "快慢指针找中间；用 slow.next 找到右半开头后断开，再分别递归排序。"
          },
          {
            "line": 15,
            "text": "从两条有序链取出较小节点接到 tail；一边耗尽后，把另一边整体接上。"
          },
          {
            "line": 22,
            "text": "跳过辅助头 dummy，返回这次归并的结果。"
          }
        ]
      },
      {
        "id": 23,
        "title": "合并 K 个升序链表",
        "slug": "merge-k-sorted-lists",
        "level": "HARD",
        "cost": "O(k+N log(k+1)) 时间，O(k) 空间；N 为节点总数",
        "code": "class Solution:\n    def mergeKLists(self, lists):\n        from heapq import heapify, heappop, heappush\n        # 把每条非空链的头放入小顶堆；元组里的链编号让同值节点不需要直接比较。\n        heap = [(node.val, i, node) for i, node in enumerate(lists) if node]\n        heapify(heap)\n        dummy = tail = ListNode(0)\n        while heap:\n            # 每次弹出所有链头中最小的节点，有后继就把后继补入堆。\n            _, i, node = heappop(heap)\n            if node.next:\n                heappush(heap, (node.next.val, i, node.next))\n            # 把弹出的节点接到结果后面；堆空时返回 dummy.next。\n            tail.next = node\n            tail = node\n        return dummy.next",
        "plain": "将 k 条升序链表合并为一条升序链表。",
        "example": {
          "input": "lists = [2 → 8, 空链, 1 → 6, 3 → 4]",
          "output": "1 → 2 → 3 → 4 → 6 → 8",
          "explanation": "每条链原本各自有序，现在要合成一条总的升序链。空链没有东西可合入。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0023.merge-k-sorted-lists.html",
        "variants": [
          {
            "title": "分治：两两合并有序链表",
            "cost": "O(k + N log(k+1)) 时间，O(k) 空间",
            "code": "class Solution:\n    def mergeKLists(self, lists):\n        from collections import deque\n        # 队列里一开始放每条链的头。\n        pending = deque(lists)\n        if not pending:\n            return None\n        while len(pending) > 1:\n            # 每次取两条链，按较小头优先的方法合并，将结果重新放到队尾。\n            a, b = pending.popleft(), pending.popleft()\n            dummy = tail = ListNode()\n            while a and b:\n                if a.val > b.val:\n                    a, b = b, a\n                tail.next, a = a, a.next\n                tail = tail.next\n            tail.next = a or b\n            pending.append(dummy.next)\n        # 重复至只剩一条，返回它。\n        return pending[0]",
            "walkthrough": [
              {
                "line": 5,
                "text": "队列里一开始放每条链的头。"
              },
              {
                "line": 10,
                "text": "每次取两条链，按较小头优先的方法合并，将结果重新放到队尾。"
              },
              {
                "line": 20,
                "text": "重复至只剩一条，返回它。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 5,
            "text": "把每条非空链的头放入小顶堆；元组里的链编号让同值节点不需要直接比较。"
          },
          {
            "line": 10,
            "text": "每次弹出所有链头中最小的节点，有后继就把后继补入堆。"
          },
          {
            "line": 14,
            "text": "把弹出的节点接到结果后面；堆空时返回 dummy.next。"
          }
        ]
      },
      {
        "id": 146,
        "title": "LRU 缓存",
        "slug": "lru-cache",
        "level": "MEDIUM",
        "cost": "每次平均 O(1) 时间，O(capacity) 空间",
        "code": "class Entry:\n    def __init__(self, key=None, value=None):\n        self.key, self.value = key, value\n        self.prev = self.next = None\n\nclass LRUCache:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.items = {}\n        # 缓存用字典按键找节点，用双向链表排访问顺序；两个占位节点框住实际数据。\n        self.newest, self.oldest = Entry(), Entry()\n        self.newest.next = self.oldest\n        self.oldest.prev = self.newest\n\n    # 移动节点分两步：先用 _unlink 摘下，再用 _insert_first 插到\n    # newest 后面。\n    def _unlink(self, node):\n        node.prev.next = node.next\n        node.next.prev = node.prev\n\n    def _insert_first(self, node):\n        node.prev, node.next = self.newest, self.newest.next\n        node.next.prev = self.newest.next = node\n\n    # 没找到键就返回 -1；找到就移到最前，并返回 node.value。\n    def get(self, key):\n        node = self.items.get(key)\n        if node is None:\n            return -1\n        self._unlink(node)\n        self._insert_first(node)\n        return node.value\n\n    # 写入时新建或修改节点并放最前；超出容量就摘掉 oldest 前的节点，同时从字典删除。\n    def put(self, key, value):\n        node = self.items.get(key)\n        if node is None:\n            node = self.items[key] = Entry(key, value)\n        else:\n            self._unlink(node)\n            node.value = value\n        self._insert_first(node)\n        if len(self.items) > self.capacity:\n            evicted = self.oldest.prev\n            self._unlink(evicted)\n            del self.items[evicted.key]",
        "plain": "实现固定容量的缓存。读取或写入会刷新使用顺序，容量不足时淘汰最久没用的键。",
        "example": {
          "input": "容量 2；put(4,40)，put(7,70)，get(4)，put(9,90)，get(7)",
          "output": "两次 get 分别得到 40、-1",
          "explanation": "读过 4 以后，4 成了最近用过的；再放 9 时该赶走 7，所以最后查不到 7。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0146.lru-cache.html",
        "variants": [
          {
            "title": "有序字典：用库函数维护访问顺序",
            "code": "from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        # OrderedDict 按访问次序排列，左端最旧，右端最新。\n        self.data = OrderedDict()\n\n    # 存在的键被读时移到右端；缺失的键返回 -1。\n    def get(self, key):\n        if key not in self.data:\n            return -1\n        self.data.move_to_end(key)\n        return self.data[key]\n\n    # 写入也要移到右端；超出容量则用 popitem(last=False) 淘汰左端。\n    def put(self, key, value):\n        self.data[key] = value\n        self.data.move_to_end(key)\n        if len(self.data) > self.capacity:\n            self.data.popitem(last=False)",
            "cost": "每次平均 O(1) 时间，O(capacity) 空间",
            "walkthrough": [
              {
                "line": 7,
                "text": "OrderedDict 按访问次序排列，左端最旧，右端最新。"
              },
              {
                "line": 10,
                "text": "存在的键被读时移到右端；缺失的键返回 -1。"
              },
              {
                "line": 17,
                "text": "写入也要移到右端；超出容量则用 popitem(last=False) 淘汰左端。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 11,
            "text": "缓存用字典按键找节点，用双向链表排访问顺序；两个占位节点框住实际数据。"
          },
          {
            "line": 17,
            "text": "移动节点分两步：先用 _unlink 摘下，再用 _insert_first 插到 newest 后面。"
          },
          {
            "line": 26,
            "text": "没找到键就返回 -1；找到就移到最前，并返回 node.value。"
          },
          {
            "line": 35,
            "text": "写入时新建或修改节点并放最前；超出容量就摘掉 oldest 前的节点，同时从字典删除。"
          }
        ]
      }
    ]
  },
  {
    "name": "二叉树",
    "questions": [
      {
        "id": 94,
        "title": "二叉树的中序遍历",
        "slug": "binary-tree-inorder-traversal",
        "level": "EASY",
        "cost": "时间 O(n)，递归栈 O(h)，输出 O(n)；h 为树高。",
        "code": "class Solution:\n    def inorderTraversal(self, root):\n        # result 存访问顺序；dfs 遇到空节点就直接结束这一层。\n        result = []\n        def dfs(node):\n            if node is None:\n                return\n            # 对任何节点都先递归访问左子树，再记录自己的值，然后访问右子树。\n            dfs(node.left)\n            result.append(node.val)\n            dfs(node.right)\n        # 从根启动这一过程；递归结束后返回 result。\n        dfs(root)\n        return result",
        "plain": "按左子树、根节点、右子树的顺序返回二叉树节点值。",
        "example": {
          "input": "树的层序表示：[8, 3, 10, null, 5]",
          "output": "[3, 5, 8, 10]",
          "explanation": "先访问 8 的左子树：节点 3 没有左孩子，读完它再读右孩子 5。然后回到 8，最后读 10。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0094.binary-tree-inorder-traversal.html",
        "variants": [
          {
            "title": "显式栈：迭代中序遍历",
            "code": "class Solution:\n    def inorderTraversal(self, root):\n        ans, stack = [], []\n        while root or stack:\n            # 沿左链不断入栈，保留以后还要读的节点。\n            while root:\n                stack.append(root)\n                root = root.left\n            # 左侧走尽就弹出并记录值，然后转去处理右子树。\n            root = stack.pop()\n            ans.append(root.val)\n            root = root.right\n        # 当前节点和待处理栈都空了就返回结果。\n        return ans",
            "cost": "O(n) 时间，O(h) 空间，不计结果",
            "walkthrough": [
              {
                "line": 6,
                "text": "沿左链不断入栈，保留以后还要读的节点。"
              },
              {
                "line": 10,
                "text": "左侧走尽就弹出并记录值，然后转去处理右子树。"
              },
              {
                "line": 14,
                "text": "当前节点和待处理栈都空了就返回结果。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "result 存访问顺序；dfs 遇到空节点就直接结束这一层。"
          },
          {
            "line": 9,
            "text": "对任何节点都先递归访问左子树，再记录自己的值，然后访问右子树。"
          },
          {
            "line": 13,
            "text": "从根启动这一过程；递归结束后返回 result。"
          }
        ]
      },
      {
        "id": 104,
        "title": "二叉树的最大深度",
        "slug": "maximum-depth-of-binary-tree",
        "level": "EASY",
        "cost": "O(n) 时间，O(h) 空间",
        "code": "class Solution:\n    def maxDepth(self, root):\n        # 栈里放节点及其深度，根节点深度为 1。\n        stack = [(root, 1)] if root else []\n        best = 0\n        while stack:\n            node, depth = stack.pop()\n            # 每次取一个节点更新最大深度，孩子以 depth + 1 入栈。\n            best = max(best, depth)\n            if node.left:\n                stack.append((node.left, depth + 1))\n            if node.right:\n                stack.append((node.right, depth + 1))\n        # 栈空时所有深度都检查过了。\n        return best",
        "plain": "求二叉树从根到最深叶子的节点数；空树深度为零。",
        "example": {
          "input": "树的层序表示：[6, 2, 9, null, 4]",
          "output": "3",
          "explanation": "最深的一条路是 6 → 2 → 4。深度数这条路上的节点数，所以是 3，不是两条边。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0104.maximum-depth-of-binary-tree.html",
        "variants": [
          {
            "title": "递归：取左右子树深度的较大值",
            "code": "class Solution:\n    def maxDepth(self, root):\n        # 空树的深度是零，直接返回。\n        if root is None:\n            return 0\n        # 对左右子树分别调用 maxDepth，获得各自的最大深度。\n        left = self.maxDepth(root.left)\n        right = self.maxDepth(root.right)\n        # 取更深的一边再加一，把根节点这一层也算进去。\n        return max(left, right) + 1",
            "cost": "时间 O(n)，递归栈 O(h)；h 为树高。 深度过大时用主代码。",
            "walkthrough": [
              {
                "line": 4,
                "text": "空树的深度是零，直接返回。"
              },
              {
                "line": 7,
                "text": "对左右子树分别调用 maxDepth，获得各自的最大深度。"
              },
              {
                "line": 10,
                "text": "取更深的一边再加一，把根节点这一层也算进去。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "栈里放节点及其深度，根节点深度为 1。"
          },
          {
            "line": 9,
            "text": "每次取一个节点更新最大深度，孩子以 depth + 1 入栈。"
          },
          {
            "line": 15,
            "text": "栈空时所有深度都检查过了。"
          }
        ],
        "codeNote": "主解法用显式栈，适合节点全挤在一侧的深树；递归版更短，可展开逐步对照。"
      },
      {
        "id": 226,
        "title": "翻转二叉树",
        "slug": "invert-binary-tree",
        "level": "EASY",
        "cost": "O(n) 时间，O(h) 递归栈空间；h 为树高",
        "code": "class Solution:\n    def invertTree(self, root):\n        # 到空节点就直接返回。\n        if root is None:\n            return None\n        # 先交换当前节点的两个孩子。\n        root.left, root.right = root.right, root.left\n        # 再递归翻转换过来的左、右子树；两边都处理完就返回原根节点。\n        self.invertTree(root.left)\n        self.invertTree(root.right)\n        return root",
        "plain": "将二叉树变成它的镜像并返回根节点。",
        "example": {
          "input": "树的层序表示：[6, 2, 9, null, 4]",
          "output": "[6, 9, 2, null, null, 4]",
          "explanation": "根下的 2 和 9 换边；2 原本在右侧的孩子 4 也要换到 2 的左边。整棵树像照镜子。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0226.invert-binary-tree.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "到空节点就直接返回。"
          },
          {
            "line": 7,
            "text": "先交换当前节点的两个孩子。"
          },
          {
            "line": 9,
            "text": "再递归翻转换过来的左、右子树；两边都处理完就返回原根节点。"
          }
        ]
      },
      {
        "id": 101,
        "title": "对称二叉树",
        "slug": "symmetric-tree",
        "level": "EASY",
        "cost": "O(n) 时间，O(h) 递归栈空间；h 为树高",
        "code": "class Solution:\n    def isSymmetric(self, root):\n        # mirrors 检查两棵树能不能彼此照镜子；遇到空节点时，两边都空才算匹配。\n        def mirrors(a, b):\n            if a is None or b is None:\n                return a is b\n            # 两边非空则先比较节点值。\n            if a.val != b.val:\n                return False\n            # 值相同，还要递归对比左边的左与右边的右，以及左边的右与右边的左；从根的两侧开始。\n            return mirrors(a.left, b.right) and mirrors(a.right, b.left)\n\n        return root is None or mirrors(root.left, root.right)",
        "plain": "检查二叉树是否关于根节点所在的中轴对称。",
        "example": {
          "input": "树的层序表示：[7, 3, 3, 1, 4, 4, 1]",
          "output": "True",
          "explanation": "左边的外侧 1 对着右边的外侧 1，左边的内侧 4 对着右边的内侧 4，位置和值都镜像。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0101.symmetric-tree.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "mirrors 检查两棵树能不能彼此照镜子；遇到空节点时，两边都空才算匹配。"
          },
          {
            "line": 8,
            "text": "两边非空则先比较节点值。"
          },
          {
            "line": 11,
            "text": "值相同，还要递归对比左边的左与右边的右，以及左边的右与右边的左；从根的两侧开始。"
          }
        ]
      },
      {
        "id": 543,
        "title": "二叉树的直径",
        "slug": "diameter-of-binary-tree",
        "level": "EASY",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def diameterOfBinaryTree(self, root):\n        best, height = 0, {None: 0}\n        # 节点第一次入栈时标 False；子节点的高度先算，父节点留到第二次。\n        stack = [(root, False)] if root else []\n        while stack:\n            node, done = stack.pop()\n            # 取出标 True 的节点时，左右高度已经存进 height；更新直径和本节点高度。\n            if done:\n                l, r = height[node.left], height[node.right]\n                best = max(best, l + r)\n                height[node] = 1 + max(l, r)\n            else:\n                stack.append((node, True))\n                for child in (node.left, node.right):\n                    if child:\n                        stack.append((child, False))\n        return best",
        "plain": "在树上任选两个节点，沿着连线走过去，不能经过同一个节点两次。问最长的一趟要走几条边。起终点都可以不在根上。",
        "example": {
          "input": "树的层序表示：[6, 2, null, 1, 5, 0, null, null, 8]",
          "output": "4",
          "explanation": "最长的一条路是 0 → 1 → 2 → 5 → 8，一共走四条边。这条路没有经过根 6。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0543.diameter-of-binary-tree.html",
        "variants": [
          {
            "title": "递归后序：用子树高度更新直径",
            "code": "class Solution:\n    def diameterOfBinaryTree(self, root):\n        # best 保存见过的最长直径；height 返回子树从根往下的节点数，空树返回 0。\n        best = 0\n        def height(node):\n            nonlocal best\n            if node is None:\n                return 0\n            # 先问左右子树各有多高。经过当前节点、两头分别向下走的路径有 left + right\n            # 条边。\n            left = height(node.left)\n            right = height(node.right)\n            best = max(best, left + right)\n            # 把左右较高的一边加上当前节点，作为给父节点的高度；全树算完后返回 best。\n            return 1 + max(left, right)\n        height(root)\n        return best",
            "cost": "时间 O(n)，递归栈 O(h)；h 为树高。极深的树可选下面的迭代版。 深度过大时用主代码。",
            "walkthrough": [
              {
                "line": 4,
                "text": "best 保存见过的最长直径；height 返回子树从根往下的节点数，空树返回 0。"
              },
              {
                "line": 11,
                "text": "先问左右子树各有多高。经过当前节点、两头分别向下走的路径有 left + right 条边。"
              },
              {
                "line": 15,
                "text": "把左右较高的一边加上当前节点，作为给父节点的高度；全树算完后返回 best。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 5,
            "text": "节点第一次入栈时标 False；子节点的高度先算，父节点留到第二次。"
          },
          {
            "line": 9,
            "text": "取出标 True 的节点时，左右高度已经存进 height；更新直径和本节点高度。"
          }
        ],
        "codeNote": "主解法用显式栈保存后序处理顺序，适合特别深的树；递归版可用来读懂高度是怎么返回的。"
      },
      {
        "id": 102,
        "title": "二叉树的层序遍历",
        "slug": "binary-tree-level-order-traversal",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(w) 空间，不计结果；w 为最大层宽",
        "code": "class Solution:\n    def levelOrder(self, root):\n        from collections import deque\n        # 有根就入队，ans 存每层的结果。\n        q = deque([root] if root else [])\n        ans = []\n        while q:\n            row = []\n            # 每轮开始时用队列长度锁定这一层的节点数；新加入的孩子留到下一轮。\n            for _ in range(len(q)):\n                node = q.popleft()\n                row.append(node.val)\n                if node.left:\n                    q.append(node.left)\n                if node.right:\n                    q.append(node.right)\n            # 节点依次左孩子先入队、右孩子后入队；本层取完把 row 存进 ans。\n            ans.append(row)\n        return ans",
        "plain": "从根开始逐层返回节点值，同层按从左到右排列。",
        "example": {
          "input": "树的层序表示：[8, 4, 9, 2, null, null, 7]",
          "output": "[[8], [4, 9], [2, 7]]",
          "explanation": "把每一层单独装成一个列表，同层从左到右。不存在的孩子不写进结果。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0102.binary-tree-level-order-traversal.html",
        "walkthrough": [
          {
            "line": 5,
            "text": "有根就入队，ans 存每层的结果。"
          },
          {
            "line": 10,
            "text": "每轮开始时用队列长度锁定这一层的节点数；新加入的孩子留到下一轮。"
          },
          {
            "line": 18,
            "text": "节点依次左孩子先入队、右孩子后入队；本层取完把 row 存进 ans。"
          }
        ]
      },
      {
        "id": 108,
        "title": "将有序数组转换为二叉搜索树",
        "slug": "convert-sorted-array-to-binary-search-tree",
        "level": "EASY",
        "cost": "O(n) 时间，O(log n) 栈空间，不计新树",
        "code": "class Solution:\n    def sortedArrayToBST(self, nums):\n        # build(l, r) 构造 nums[l:r] 对应的树，空范围返回 None。\n        def build(l, r):\n            if l >= r:\n                return None\n            # 用中间元素作为根，让两边的元素数量尽量接近。\n            m = (l + r) // 2\n            # 小于根的左半段递归建左子树，另一半建右子树；最外层处理整段数组。\n            return TreeNode(nums[m], build(l, m), build(m + 1, r))\n        return build(0, len(nums))",
        "plain": "把升序数组转换为高度平衡的二叉搜索树。",
        "example": {
          "input": "nums = [2, 4, 7, 11, 15]",
          "output": "一种结果：[7, 4, 15, 2, null, 11]",
          "explanation": "用 7 作根，较小的 2、4 放左边，较大的 11、15 放右边，并让每个节点的两侧高度最多差 1。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0108.convert-sorted-array-to-binary-search-tree.html",
        "variants": [
          {
            "title": "队列：迭代构造左右区间",
            "cost": "O(n) 时间，O(n) 额外空间",
            "code": "class Solution:\n    def sortedArrayToBST(self, nums):\n        from collections import deque\n        if not nums:\n            return None\n        root = TreeNode(0)\n        # 队列中一项是待填写节点及其数组范围 [lo, hi)。\n        pending = deque([(root, 0, len(nums))])\n        while pending:\n            node, lo, hi = pending.popleft()\n            # 取中点填入当前节点，再为非空的左右区间各建一个节点并入队。\n            mid = (lo + hi) // 2\n            node.val = nums[mid]\n            if lo < mid:\n                node.left = TreeNode(0)\n                pending.append((node.left, lo, mid))\n            if mid + 1 < hi:\n                node.right = TreeNode(0)\n                pending.append((node.right, mid + 1, hi))\n        # 所有区间填完后，返回最初创建的根。\n        return root",
            "walkthrough": [
              {
                "line": 8,
                "text": "队列中一项是待填写节点及其数组范围 [lo, hi)。"
              },
              {
                "line": 12,
                "text": "取中点填入当前节点，再为非空的左右区间各建一个节点并入队。"
              },
              {
                "line": 21,
                "text": "所有区间填完后，返回最初创建的根。"
              }
            ]
          },
          {
            "title": "递归切片：直接传左右子数组",
            "cost": "O(n log(n+1)) 时间，O(n) 额外空间，不计新树",
            "code": "class Solution:\n    def sortedArrayToBST(self, nums):\n        # 子数组为空时不建节点。\n        if not nums:\n            return None\n        # 取中间值建根，再把前半、后半切成新列表，分别递归建左右子树。\n        mid = len(nums) // 2\n        return TreeNode(nums[mid],\n                        self.sortedArrayToBST(nums[:mid]),\n                        self.sortedArrayToBST(nums[mid + 1:]))",
            "walkthrough": [
              {
                "line": 4,
                "text": "子数组为空时不建节点。"
              },
              {
                "line": 7,
                "text": "取中间值建根，再把前半、后半切成新列表，分别递归建左右子树。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "build(l, r) 构造 nums[l:r] 对应的树，空范围返回 None。"
          },
          {
            "line": 8,
            "text": "用中间元素作为根，让两边的元素数量尽量接近。"
          },
          {
            "line": 10,
            "text": "小于根的左半段递归建左子树，另一半建右子树；最外层处理整段数组。"
          }
        ]
      },
      {
        "id": 98,
        "title": "验证二叉搜索树",
        "slug": "validate-binary-search-tree",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(h) 空间",
        "code": "class Solution:\n    def isValidBST(self, root):\n        # stack 模拟中序遍历，last 是上一个访问值，初始化为负无穷。\n        stack, last = [], float('-inf')\n        while stack or root:\n            # 沿左孩子不断入栈，走到底才弹出当前最小的待访问节点。\n            while root:\n                stack.append(root)\n                root = root.left\n            root = stack.pop()\n            # 当前值必须严格大于 last；然后更新 last，转去访问右子树；都通过才返回\n            # True。\n            if root.val <= last:\n                return False\n            last = root.val\n            root = root.right\n        return True",
        "plain": "判断整棵树是否满足二叉搜索树的严格大小关系。",
        "example": {
          "input": "树的层序表示：[8, 3, 12, null, null, 6, 15]",
          "output": "False",
          "explanation": "6 虽然比直接父节点 12 小，却在根 8 的右子树里；根的右子树每个值都要比 8 大。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0098.validate-binary-search-tree.html",
        "variants": [
          {
            "title": "中序结果列表",
            "cost": "O(n) 时间，O(n) 空间",
            "code": "class Solution:\n    def isValidBST(self, root):\n        # 用 stack 中序遍历，把每次访问的值放进 ordered。\n        ordered, stack = [], []\n        while root or stack:\n            while root:\n                stack.append(root)\n                root = root.left\n            node = stack.pop()\n            ordered.append(node.val)\n            root = node.right\n        # 遍历后逐对比较相邻值；每一对都严格递增才是搜索树。\n        return all(ordered[i-1] < ordered[i] for i in range(1, len(ordered)))",
            "walkthrough": [
              {
                "line": 4,
                "text": "用 stack 中序遍历，把每次访问的值放进 ordered。"
              },
              {
                "line": 13,
                "text": "遍历后逐对比较相邻值；每一对都严格递增才是搜索树。"
              }
            ]
          },
          {
            "title": "递归中序：只记前一个值",
            "cost": "O(n) 时间，O(h) 递归栈空间",
            "code": "class Solution:\n    def isValidBST(self, root):\n        # previous 保存已经访问的最后一个值。\n        previous = float('-inf')\n\n        def valid(node):\n            nonlocal previous\n            if not node:\n                return True\n            # 先递归检查左子树，再确认当前值大于 previous；任一步失败就停。\n            if not valid(node.left) or node.val <= previous:\n                return False\n            # 记下当前值，再递归检查右子树。\n            previous = node.val\n            return valid(node.right)\n\n        return valid(root)",
            "walkthrough": [
              {
                "line": 4,
                "text": "previous 保存已经访问的最后一个值。"
              },
              {
                "line": 11,
                "text": "先递归检查左子树，再确认当前值大于 previous；任一步失败就停。"
              },
              {
                "line": 14,
                "text": "记下当前值，再递归检查右子树。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "stack 模拟中序遍历，last 是上一个访问值，初始化为负无穷。"
          },
          {
            "line": 7,
            "text": "沿左孩子不断入栈，走到底才弹出当前最小的待访问节点。"
          },
          {
            "line": 13,
            "text": "当前值必须严格大于 last；然后更新 last，转去访问右子树；都通过才返回 True。"
          }
        ]
      },
      {
        "id": 230,
        "title": "二叉搜索树中第 K 小的元素",
        "slug": "kth-smallest-element-in-a-bst",
        "level": "MEDIUM",
        "cost": "O(h+k) 时间，O(h) 空间",
        "code": "class Solution:\n    def kthSmallest(self, root, k):\n        stack = []\n        while stack or root:\n            # 沿左链入栈，从中序的最小值开始。\n            while root:\n                stack.append(root)\n                root = root.left\n            root = stack.pop()\n            # 每弹出一个节点就减去一个名次，数到 0 立即返回；否则处理右侧。\n            k -= 1\n            if k == 0:\n                return root.val\n            root = root.right",
        "plain": "求二叉搜索树中按升序排列的第 k 个节点值。",
        "example": {
          "input": "树的层序表示：[8, 3, 12, 1, 5]；k = 4",
          "output": "8",
          "explanation": "树里的值从小到大是 1、3、5、8、12。第 4 小就是 8，k 从 1 开始数。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0230.kth-smallest-element-in-a-bst.html",
        "variants": [
          {
            "title": "递归中序：走到第 k 个节点就停止",
            "code": "class Solution:\n    def kthSmallest(self, root, k):\n        answer = None\n\n        # 用中序顺序从小到大访问，空节点或已经找到答案时就结束。\n        def inorder(node):\n            nonlocal k, answer\n            if node is None or k == 0:\n                return\n            # 先处理更小的左子树，如果那边已经找到，就不用检查当前节点。\n            inorder(node.left)\n            if k == 0:\n                return\n            # 访问当前节点时倒数一个名次。k 变成 0 就存下节点值；否则继续查右子树。\n            k -= 1\n            if k == 0:\n                answer = node.val\n                return\n            inorder(node.right)\n\n        # 从根启动搜索，最后返回保存的 answer。\n        inorder(root)\n        return answer",
            "cost": "时间 O(h + k)，递归栈 O(h)；h 为树高。 深度过大时用主代码。",
            "walkthrough": [
              {
                "line": 6,
                "text": "用中序顺序从小到大访问，空节点或已经找到答案时就结束。"
              },
              {
                "line": 11,
                "text": "先处理更小的左子树，如果那边已经找到，就不用检查当前节点。"
              },
              {
                "line": 15,
                "text": "访问当前节点时倒数一个名次。k 变成 0 就存下节点值；否则继续查右子树。"
              },
              {
                "line": 22,
                "text": "从根启动搜索，最后返回保存的 answer。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 6,
            "text": "沿左链入栈，从中序的最小值开始。"
          },
          {
            "line": 11,
            "text": "每弹出一个节点就减去一个名次，数到 0 立即返回；否则处理右侧。"
          }
        ],
        "codeNote": "主解法不受树深和 Python 递归上限的影响；同样按左、根、右的顺序检查。"
      },
      {
        "id": 199,
        "title": "二叉树的右视图",
        "slug": "binary-tree-right-side-view",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(w) 空间，不计结果",
        "code": "class Solution:\n    def rightSideView(self, root):\n        from collections import deque\n        # 把根放入队列；空树直接让队列为空。\n        q = deque([root] if root else [])\n        ans = []\n        while q:\n            # 每轮只取当前层的节点，按左、右顺序追加孩子，因此本层也是从左往右处理。\n            for _ in range(len(q)):\n                node = q.popleft()\n                if node.left:\n                    q.append(node.left)\n                if node.right:\n                    q.append(node.right)\n            # 本层循环结束时，node 保留最后弹出的节点；它就是右边看到的那个。\n            ans.append(node.val)\n        return ans",
        "plain": "返回从二叉树右边能看到的节点，按从上到下排列。",
        "example": {
          "input": "树的层序表示：[8, 3, 9, null, 5]",
          "output": "[8, 9, 5]",
          "explanation": "从右边看，第二层只能看见 9；第三层虽然来自左子树，但只有一个 5，所以也看得见。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0199.binary-tree-right-side-view.html",
        "walkthrough": [
          {
            "line": 5,
            "text": "把根放入队列；空树直接让队列为空。"
          },
          {
            "line": 9,
            "text": "每轮只取当前层的节点，按左、右顺序追加孩子，因此本层也是从左往右处理。"
          },
          {
            "line": 16,
            "text": "本层循环结束时，node 保留最后弹出的节点；它就是右边看到的那个。"
          }
        ]
      },
      {
        "id": 114,
        "title": "二叉树展开为链表",
        "slug": "flatten-binary-tree-to-linked-list",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def flatten(self, root):\n        # 沿当前树的右边走；没有左子树，这一步不用重新接线。\n        while root:\n            if root.left:\n                # 有左子树则沿它的右边走到底，先把原来的右子树接在那里。\n                tail = root.left\n                while tail.right:\n                    tail = tail.right\n                tail.right = root.right\n                # 再把左子树整个移到右边、清空左指针；随后处理新的右孩子，直到全部节点串好。\n                root.right, root.left = root.left, None\n            root = root.right",
        "plain": "原地把二叉树展开成沿右指针行进的单链，顺序与先序遍历一致，左指针全部清空。",
        "example": {
          "input": "树的层序表示：[8, 3, 9, 2, 5]",
          "output": "沿右指针：8 → 3 → 2 → 5 → 9",
          "explanation": "按「先看自己、再左边、再右边」排成一条。所有节点的左指针要清空，原树直接改成这条链。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0114.flatten-binary-tree-to-linked-list.html",
        "variants": [
          {
            "title": "逆序先序：右、左、根",
            "cost": "O(n) 时间，O(h) 递归栈空间",
            "code": "class Solution:\n    def flatten(self, root):\n        # following 是已经展开的那段链的头，初始为空。\n        following = None\n\n        def visit(node):\n            nonlocal following\n            if not node:\n                return\n            # 先右后左再到当前节点，刚好是目标链表顺序的反向。\n            visit(node.right)\n            visit(node.left)\n            node.left = None\n            # 把当前节点接到已展开段之前，清空左指针，再让 following 指向当前节点。\n            node.right = following\n            following = node\n\n        visit(root)",
            "walkthrough": [
              {
                "line": 4,
                "text": "following 是已经展开的那段链的头，初始为空。"
              },
              {
                "line": 11,
                "text": "先右后左再到当前节点，刚好是目标链表顺序的反向。"
              },
              {
                "line": 15,
                "text": "把当前节点接到已展开段之前，清空左指针，再让 following 指向当前节点。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "沿当前树的右边走；没有左子树，这一步不用重新接线。"
          },
          {
            "line": 7,
            "text": "有左子树则沿它的右边走到底，先把原来的右子树接在那里。"
          },
          {
            "line": 12,
            "text": "再把左子树整个移到右边、清空左指针；随后处理新的右孩子，直到全部节点串好。"
          }
        ]
      },
      {
        "id": 105,
        "title": "从前序与中序遍历序列构造二叉树",
        "slug": "construct-binary-tree-from-preorder-and-inorder-traversal",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(h) 空间，不计新树",
        "code": "class Solution:\n    def buildTree(self, preorder, inorder):\n        if not preorder:\n            return None\n        # 先序首项建根，stack 暂存还没在中序中确认完的祖先。\n        root = TreeNode(preorder[0])\n        stack, j = [root], 0\n        for i in range(1, len(preorder)):\n            child = TreeNode(preorder[i])\n            parent = stack[-1]\n            # 栈顶还不是中序当前项，说明左侧没建完，新节点接到左边。\n            if parent.val != inorder[j]:\n                parent.left = child\n            else:\n                # 若相等就按中序连续弹栈，新节点接到最后弹出节点的右边；最后返回根。\n                while stack and stack[-1].val == inorder[j]:\n                    parent = stack.pop()\n                    j += 1\n                parent.right = child\n            stack.append(child)\n        return root",
        "plain": "给定不含重复值的先序和中序遍历结果，还原二叉树。",
        "example": {
          "input": "preorder = [8, 3, 5, 10]；inorder = [3, 5, 8, 10]",
          "output": "树的层序表示：[8, 3, 10, null, 5]",
          "explanation": "先序先给出根 8；中序里 8 左边的 3、5 属于左子树，10 在右边。继续还原左子树，5 是 3 的右孩子。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0105.construct-binary-tree-from-preorder-and-inorder-traversal.html",
        "variants": [
          {
            "title": "递归切分：用前序选根、用中序分左右",
            "code": "class Solution:\n    # start 标记本段前序的开头，left 和 right 划出中序范围；范围为空就返回\n    # None。\n    def buildTree(self, preorder, inorder):\n        # 先记每个值在中序数组的位置，找根时不必每次重扫。\n        index = {value: i for i, value in enumerate(inorder)}\n\n        def build(start, left, right):\n            if left == right:\n                return None\n            value = preorder[start]\n            # preorder[start] 是本段根，mid - left 是左子树节点数。\n            mid = index[value]\n            root = TreeNode(value)\n            # 左子树前序从根之后开始，右子树跳过根及左子树的那一段；递归建好后返回根节点。\n            root.left = build(start + 1, left, mid)\n            root.right = build(start + 1 + mid - left, mid + 1, right)\n            return root\n\n        return build(0, 0, len(inorder))",
            "cost": "时间 O(n)，辅助空间 O(n)（下标表与递归栈），输出 O(n)。 深度过大时用主代码。",
            "walkthrough": [
              {
                "line": 6,
                "text": "先记每个值在中序数组的位置，找根时不必每次重扫。"
              },
              {
                "line": 4,
                "text": "start 标记本段前序的开头，left 和 right 划出中序范围；范围为空就返回 None。"
              },
              {
                "line": 13,
                "text": "preorder[start] 是本段根，mid - left 是左子树节点数。"
              },
              {
                "line": 16,
                "text": "左子树前序从根之后开始，右子树跳过根及左子树的那一段；递归建好后返回根节点。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 6,
            "text": "先序首项建根，stack 暂存还没在中序中确认完的祖先。"
          },
          {
            "line": 12,
            "text": "栈顶还不是中序当前项，说明左侧没建完，新节点接到左边。"
          },
          {
            "line": 16,
            "text": "若相等就按中序连续弹栈，新节点接到最后弹出节点的右边；最后返回根。"
          }
        ],
        "codeNote": "主解法用显式栈，适合大量节点排成一条链时使用；递归版本更直观，适合先理解区间如何切分。"
      },
      {
        "id": 437,
        "title": "路径总和 III",
        "slug": "path-sum-iii",
        "level": "MEDIUM",
        "cost": "平均 O(n) 时间，O(h) 空间",
        "code": "class Solution:\n    def pathSum(self, root, targetSum):\n        freq, count = {0: 1}, 0\n        # 栈里存节点、前缀和及进出标记。\n        stack = [(root, 0, False)] if root else []\n        while stack:\n            node, s, done = stack.pop()\n            # 带退出标记时撤销该前缀；否则先查能组成多少路径，再记当前前缀。\n            if done:\n                freq[s] -= 1\n                if freq[s] == 0:\n                    del freq[s]\n            else:\n                s += node.val\n                count += freq.get(s - targetSum, 0)\n                freq[s] = freq.get(s, 0) + 1\n                # 退出任务比孩子先压栈，所以会等孩子都处理完才执行。\n                stack.append((node, s, True))\n                for child in (node.left, node.right):\n                    if child:\n                        stack.append((child, s, False))\n        return count",
        "plain": "统计向下走且节点值总和等于目标的路径，路径可从任意节点开始或结束。",
        "example": {
          "input": "树的层序表示：[4, -1, 3, 4]；targetSum = 3",
          "output": "3",
          "explanation": "可走 4（根）→ -1，也可走 -1 → 4（左下角），右侧单独的 3 也是一条。只能顺着父到子的方向走。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0437.path-sum-iii.html",
        "variants": [
          {
            "title": "枚举起点，再计算向下路径",
            "cost": "O(n²) 最坏时间，O(h) 空间；h 为树高",
            "code": "class Solution:\n    def pathSum(self, root, targetSum):\n        answer = 0\n        # 外层让每个节点都当一次起点。\n        starts = [root] if root else []\n        while starts:\n            start = starts.pop()\n            for child in (start.left, start.right):\n                if child:\n                    starts.append(child)\n            # 内层从当前起点向下走，携带进入节点前的和。\n            pending = [(start, 0)]\n            while pending:\n                node, before = pending.pop()\n                total = before + node.val\n                # 加上本节点后若总和等于目标，计入一次；继续把这个和传给孩子。\n                answer += total == targetSum\n                for child in (node.left, node.right):\n                    if child:\n                        pending.append((child, total))\n        return answer",
            "walkthrough": [
              {
                "line": 5,
                "text": "外层让每个节点都当一次起点。"
              },
              {
                "line": 12,
                "text": "内层从当前起点向下走，携带进入节点前的和。"
              },
              {
                "line": 17,
                "text": "加上本节点后若总和等于目标，计入一次；继续把这个和传给孩子。"
              }
            ]
          },
          {
            "title": "递归：用前缀和计数并在返回时撤销",
            "code": "class Solution:\n    def pathSum(self, root, targetSum):\n        # freq 记录当前祖先路径上每种前缀和出现几次；先记一次空路径。\n        freq = {0: 1}\n\n        def dfs(node, prefix):\n            if node is None:\n                return 0\n            prefix += node.val\n            # 把当前节点加到 prefix 后，查历史上有几个 prefix -\n            # targetSum，这些都能组成以当前节点结尾的路径\n            count = freq.get(prefix - targetSum, 0)\n            freq[prefix] = freq.get(prefix, 0) + 1\n            # 登记当前前缀供孩子使用，递归统计左右子树。\n            count += dfs(node.left, prefix) + dfs(node.right, prefix)\n            # 离开时撤销本节点记录，防止另一个分支用到它；返回这棵子树里的路径数。\n            freq[prefix] -= 1\n            if not freq[prefix]:\n                del freq[prefix]\n            return count\n\n        return dfs(root, 0)",
            "cost": "时间 O(n)，空间 O(h)；h 为树高。极深的树可选下面的迭代版。 深度过大时用主代码。",
            "walkthrough": [
              {
                "line": 4,
                "text": "freq 记录当前祖先路径上每种前缀和出现几次；先记一次空路径。"
              },
              {
                "line": 12,
                "text": "把当前节点加到 prefix 后，查历史上有几个 prefix - targetSum，这些都能组成以当前节点结尾的路径。"
              },
              {
                "line": 15,
                "text": "登记当前前缀供孩子使用，递归统计左右子树。"
              },
              {
                "line": 17,
                "text": "离开时撤销本节点记录，防止另一个分支用到它；返回这棵子树里的路径数。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 5,
            "text": "栈里存节点、前缀和及进出标记。"
          },
          {
            "line": 9,
            "text": "带退出标记时撤销该前缀；否则先查能组成多少路径，再记当前前缀。"
          },
          {
            "line": 18,
            "text": "退出任务比孩子先压栈，所以会等孩子都处理完才执行。"
          }
        ],
        "codeNote": "主解法用显式栈执行同样的前缀和过程，避免深树时因递归层数过多而中断。"
      },
      {
        "id": 236,
        "title": "二叉树的最近公共祖先",
        "slug": "lowest-common-ancestor-of-a-binary-tree",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def lowestCommonAncestor(self, root, p, q):\n        # 遍历直到 p、q 都找到，用 parent 记每个孩子的父节点。\n        parent, stack = {root: None}, [root]\n        while p not in parent or q not in parent:\n            node = stack.pop()\n            for child in (node.left, node.right):\n                if child:\n                    parent[child] = node\n                    stack.append(child)\n        ancestors = set()\n        # 从 p 一路向上，把沿途节点放入 ancestors。\n        while p:\n            ancestors.add(p)\n            p = parent[p]\n        # 从 q 向上遇到第一个在集合里的节点，就是最近公共祖先。\n        while q not in ancestors:\n            q = parent[q]\n        return q",
        "plain": "找出给定两个节点的最近公共祖先，节点可以是它自己的祖先。",
        "example": {
          "input": "树的层序表示：[8, 3, 12, 1, 5]；p 是节点 1，q 是节点 5",
          "output": "值为 3 的节点",
          "explanation": "从 1、5 分别往上找，最先共有的祖先是 3。8 也是祖先，但没 3 近。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0236.lowest-common-ancestor-of-a-binary-tree.html",
        "variants": [
          {
            "title": "后序递归：让两个分支把结果交回根",
            "code": "class Solution:\n    def lowestCommonAncestor(self, root, p, q):\n        # 遇到空节点就返回空；找到 p 或 q 则返回这个节点。\n        if root is None or root is p or root is q:\n            return root\n        # 向左右两边分别找目标，把结果存到 left、right。\n        left = self.lowestCommonAncestor(root.left, p, q)\n        right = self.lowestCommonAncestor(root.right, p, q)\n        # 两边都有结果时，当前根是分叉点；只有一边有结果就向上交出那一边。\n        return root if left and right else (left or right)",
            "cost": "O(n) 时间，O(h) 递归栈空间 深度过大时用主代码。",
            "walkthrough": [
              {
                "line": 4,
                "text": "遇到空节点就返回空；找到 p 或 q 则返回这个节点。"
              },
              {
                "line": 7,
                "text": "向左右两边分别找目标，把结果存到 left、right。"
              },
              {
                "line": 10,
                "text": "两边都有结果时，当前根是分叉点；只有一边有结果就向上交出那一边。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "遍历直到 p、q 都找到，用 parent 记每个孩子的父节点。"
          },
          {
            "line": 13,
            "text": "从 p 一路向上，把沿途节点放入 ancestors。"
          },
          {
            "line": 17,
            "text": "从 q 向上遇到第一个在集合里的节点，就是最近公共祖先。"
          }
        ],
        "codeNote": "主解法用父节点表，深树也能运行；递归版本可以对照代码随想录的分叉思路。"
      },
      {
        "id": 124,
        "title": "二叉树中的最大路径和",
        "slug": "binary-tree-maximum-path-sum",
        "level": "HARD",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def maxPathSum(self, root):\n        best, gain = float('-inf'), {None: 0}\n        # 用两次入栈确保先处理孩子；gain 存每个孩子能供父节点接入的那一段。\n        stack = [(root, False)]\n        while stack:\n            node, done = stack.pop()\n            # 第二次处理节点时，忽略负贡献，两侧相加更新全局答案；给父节点的 gain\n            # 只取较大一侧。\n            if done:\n                l, r = max(0, gain[node.left]), max(0, gain[node.right])\n                best = max(best, node.val + l + r)\n                gain[node] = node.val + max(l, r)\n            else:\n                stack.append((node, True))\n                for child in (node.left, node.right):\n                    if child:\n                        stack.append((child, False))\n        return best",
        "plain": "求二叉树中任意非空简单路径的最大节点值和。",
        "example": {
          "input": "树的层序表示：[-5, 8, 2, 4, 7]",
          "output": "19",
          "explanation": "走 4 → 8 → 7，总和 19。允许从一个孩子往上到公共祖先再往下，但不能重复经过节点，也无需走根。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0124.binary-tree-maximum-path-sum.html",
        "variants": [
          {
            "title": "递归后序：计算节点的单侧贡献",
            "code": "class Solution:\n    def maxPathSum(self, root):\n        # best 从负无穷开始，避免所有节点都是负数时误把 0 当答案。\n        best = float('-inf')\n        def gain(node):\n            nonlocal best\n            if node is None:\n                return 0\n            # 先向左右子树询问各自能往上接的收益；负贡献直接按零处理。\n            left = max(0, gain(node.left))\n            right = max(0, gain(node.right))\n            # 当前节点可以同时接左右两边组成完整路径，用总和更新 best。\n            best = max(best, node.val + left + right)\n            # 父节点只能沿一个方向接进来，所以子调用只交回当前值加较优的一侧；最终返回 best。\n            return node.val + max(left, right)\n        gain(root)\n        return best",
            "cost": "时间 O(n)，递归栈 O(h)；h 为树高。极深的树可选下面的迭代版。 深度过大时用主代码。",
            "walkthrough": [
              {
                "line": 4,
                "text": "best 从负无穷开始，避免所有节点都是负数时误把 0 当答案。"
              },
              {
                "line": 10,
                "text": "先向左右子树询问各自能往上接的收益；负贡献直接按零处理。"
              },
              {
                "line": 13,
                "text": "当前节点可以同时接左右两边组成完整路径，用总和更新 best。"
              },
              {
                "line": 15,
                "text": "父节点只能沿一个方向接进来，所以子调用只交回当前值加较优的一侧；最终返回 best。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 5,
            "text": "用两次入栈确保先处理孩子；gain 存每个孩子能供父节点接入的那一段。"
          },
          {
            "line": 10,
            "text": "第二次处理节点时，忽略负贡献，两侧相加更新全局答案；给父节点的 gain 只取较大一侧。"
          }
        ],
        "codeNote": "主解法用显式栈先处理孩子、再处理父节点；递归是同一个思路的短写法。"
      }
    ]
  },
  {
    "name": "图论",
    "questions": [
      {
        "id": 200,
        "title": "岛屿数量",
        "slug": "number-of-islands",
        "level": "MEDIUM",
        "cost": "O(mn) 时间，O(mn) 空间",
        "code": "class Solution:\n    def numIslands(self, grid):\n        m, n = len(grid), len(grid[0])\n        count = 0\n        # 按行扫描，只有遇到还没标记的陆地，count 才加一。\n        for i in range(m):\n            for j in range(n):\n                if grid[i][j] != '1':\n                    continue\n                count += 1\n                grid[i][j] = '0'\n                # 把起点置为水并入栈，随后反复弹出，检查上下左右。\n                stack = [(i, j)]\n                while stack:\n                    r, c = stack.pop()\n                    for x, y in ((r-1,c),(r+1,c),(r,c-1),(r,c+1)):\n                        if 0 <= x < m and 0 <= y < n and grid[x][y] == '1':\n                            # 发现相邻陆地就先改成水再入栈，避免重复处理；最后 count 就是岛数。\n                            grid[x][y] = '0'\n                            stack.append((x, y))\n        return count",
        "plain": "统计由上下左右相邻陆地组成的岛屿数。",
        "example": {
          "input": "grid 的三行：\"1100\"、\"0101\"、\"0011\"",
          "output": "2",
          "explanation": "左上三个 1 连成一座岛，右下三个 1 连成另一座。对角碰到不算相连，水是 0。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0200.number-of-islands.html",
        "variants": [
          {
            "title": "广度优先搜索：用队列淹没岛屿",
            "cost": "O(mn) 时间，O(mn) 空间",
            "code": "class Solution:\n    def numIslands(self, grid):\n        from collections import deque\n        m, n = len(grid), len(grid[0])\n        islands = 0\n        for r in range(m):\n            for c in range(n):\n                if grid[r][c] != '1':\n                    continue\n                islands += 1\n                grid[r][c] = '0'\n                # 每发现未处理陆地就算一个岛，把起点改成水并入队。\n                queue = deque([(r, c)])\n                while queue:\n                    # 依次取出格子找四邻，相邻陆地先标记再入队。队空说明这个岛找完了。\n                    i, j = queue.popleft()\n                    for a, b in ((i+1,j), (i-1,j), (i,j+1), (i,j-1)):\n                        if 0 <= a < m and 0 <= b < n and grid[a][b] == '1':\n                            grid[a][b] = '0'\n                            queue.append((a, b))\n        return islands",
            "walkthrough": [
              {
                "line": 13,
                "text": "每发现未处理陆地就算一个岛，把起点改成水并入队。"
              },
              {
                "line": 16,
                "text": "依次取出格子找四邻，相邻陆地先标记再入队。队空说明这个岛找完了。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 6,
            "text": "按行扫描，只有遇到还没标记的陆地，count 才加一。"
          },
          {
            "line": 13,
            "text": "把起点置为水并入栈，随后反复弹出，检查上下左右。"
          },
          {
            "line": 19,
            "text": "发现相邻陆地就先改成水再入栈，避免重复处理；最后 count 就是岛数。"
          }
        ]
      },
      {
        "id": 994,
        "title": "腐烂的橘子",
        "slug": "rotting-oranges",
        "level": "MEDIUM",
        "cost": "O(mn) 时间，O(mn) 空间",
        "code": "class Solution:\n    def orangesRotting(self, grid):\n        from collections import deque\n        m, n = len(grid), len(grid[0])\n        # 先扫一遍网格，把所有烂橘子同时入队，并数清新鲜橘子。\n        q, fresh = deque(), 0\n        for i in range(m):\n            for j in range(n):\n                if grid[i][j] == 2:\n                    q.append((i, j))\n                elif grid[i][j] == 1:\n                    fresh += 1\n        minutes = 0\n        while q and fresh:\n            minutes += 1\n            # 每分钟只处理本轮开始时已入队的橘子；新感染的要等到下一分钟传播。\n            for _ in range(len(q)):\n                r, c = q.popleft()\n                for x, y in ((r-1,c),(r+1,c),(r,c-1),(r,c+1)):\n                    if 0 <= x < m and 0 <= y < n and grid[x][y] == 1:\n                        grid[x][y] = 2\n                        # 感染后马上改成 2、减少 fresh 并入队；如果最后仍有新鲜橘子，就返回 -1。\n                        fresh -= 1\n                        q.append((x, y))\n        return minutes if fresh == 0 else -1",
        "plain": "腐烂橘子每分钟感染相邻的新鲜橘子，求全部腐烂所需时间；无法全部感染返回 −1。",
        "example": {
          "input": "grid = [[2,1,0], [0,1,1]]",
          "output": "3",
          "explanation": "左上的 2 已经烂了。第 1 分钟烂掉右一格，第 2 分钟传到下一行，第 3 分钟传到右下角。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0994.rotting-oranges.html",
        "walkthrough": [
          {
            "line": 6,
            "text": "先扫一遍网格，把所有烂橘子同时入队，并数清新鲜橘子。"
          },
          {
            "line": 17,
            "text": "每分钟只处理本轮开始时已入队的橘子；新感染的要等到下一分钟传播。"
          },
          {
            "line": 23,
            "text": "感染后马上改成 2、减少 fresh 并入队；如果最后仍有新鲜橘子，就返回 -1。"
          }
        ]
      },
      {
        "id": 207,
        "title": "课程表",
        "slug": "course-schedule",
        "level": "MEDIUM",
        "cost": "O(V+E) 时间，O(V+E) 空间",
        "code": "class Solution:\n    def canFinish(self, numCourses, prerequisites):\n        from collections import deque\n        # graph 保存每门课学完后能解锁哪些课，degree 记录每门课还缺几个先修。\n        graph = [[] for _ in range(numCourses)]\n        degree = [0] * numCourses\n        for course, pre in prerequisites:\n            graph[pre].append(course)\n            degree[course] += 1\n        # 先把 degree 为 0 的课程放入队列。\n        q = deque(i for i, d in enumerate(degree) if d == 0)\n        done = 0\n        while q:\n            pre = q.popleft()\n            done += 1\n            for course in graph[pre]:\n                # 学完一门，就把相邻课程的未完成先修数减一；刚好减到零的课程入队。\n                degree[course] -= 1\n                if degree[course] == 0:\n                    q.append(course)\n        # 只要拿出的课数等于总数就返回 True；剩下的课被循环依赖卡住了。\n        return done == numCourses",
        "plain": "课程间存在先修关系，判断是否能修完所有课程。",
        "example": {
          "input": "numCourses = 3；prerequisites = [[1,0], [2,1], [0,2]]",
          "output": "False",
          "explanation": "[1,0] 表示 1 要等 0；按这三条规则，0 又等 2、2 等 1，谁也不能最先修。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0207.course-schedule.html",
        "walkthrough": [
          {
            "line": 5,
            "text": "graph 保存每门课学完后能解锁哪些课，degree 记录每门课还缺几个先修。"
          },
          {
            "line": 11,
            "text": "先把 degree 为 0 的课程放入队列。"
          },
          {
            "line": 18,
            "text": "学完一门，就把相邻课程的未完成先修数减一；刚好减到零的课程入队。"
          },
          {
            "line": 22,
            "text": "只要拿出的课数等于总数就返回 True；剩下的课被循环依赖卡住了。"
          }
        ]
      },
      {
        "id": 208,
        "title": "实现 Trie (前缀树)",
        "slug": "implement-trie-prefix-tree",
        "level": "MEDIUM",
        "cost": "每次操作时间 O(L)；树的空间与节点数成正比（每个节点固定 26 个位置）。",
        "code": "class Trie:\n    def __init__(self):\n        # 每个节点先预留 26 个分支，is_end 记录这里是不是一个完整单词的结尾。\n        self.children = [None] * 26\n        self.is_end = False\n\n    def insert(self, word):\n        node = self\n        for char in word:\n            # 插入时把字母映射到 0 到 25，遇到空分支才创建节点；走完后标记词尾。\n            index = ord(char) - ord('a')\n            if node.children[index] is None:\n                node.children[index] = Trie()\n            node = node.children[index]\n        node.is_end = True\n\n    # 查询时沿相同分支走，遇到不存在的节点就立即返回 None。\n    def _find(self, text):\n        node = self\n        for char in text:\n            node = node.children[ord(char) - ord('a')]\n            if node is None:\n                return None\n        return node\n\n    # search 还要检查 is_end；startsWith 只要求能走完整条前缀路径。\n    def search(self, word):\n        node = self._find(word)\n        return node is not None and node.is_end\n\n    def startsWith(self, prefix):\n        return self._find(prefix) is not None",
        "plain": "实现前缀树，支持插入字符串、查询完整单词和查询前缀。",
        "example": {
          "input": "insert(\"boat\")；search(\"bo\")；startsWith(\"bo\")；insert(\"bo\")；search(\"bo\")",
          "output": "三次查询依次为 False、True、True",
          "explanation": "插入 boat 后，bo 只是开头，还没单独存为一个词；把 bo 也插入后，完整词查询才成功。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0208.implement-trie-prefix-tree.html",
        "variants": [
          {
            "title": "字典节点：按实际字符创建分支",
            "code": "class Trie:\n    def __init__(self):\n        # 子字典连到下一字符；没有边时用 setdefault 建新字典。\n        self.root = {}\n\n    def insert(self, word):\n        node = self.root\n        for c in word:\n            node = node.setdefault(c, {})\n        # 插入完整词后用特殊键 None 标词尾。\n        node[None] = True\n\n    def _find(self, text):\n        node = self.root\n        for c in text:\n            if c not in node:\n                return None\n            node = node[c]\n        return node\n\n    # 查询时沿路径走；查单词要走到有标记的节点，查前缀只要路径存在。\n    def search(self, word):\n        node = self._find(word)\n        return node is not None and None in node\n\n    def startsWith(self, prefix):\n        return self._find(prefix) is not None",
            "cost": "每次 O(k) 时间；总空间至多 O(插入字符总数)",
            "walkthrough": [
              {
                "line": 4,
                "text": "子字典连到下一字符；没有边时用 setdefault 建新字典。"
              },
              {
                "line": 11,
                "text": "插入完整词后用特殊键 None 标词尾。"
              },
              {
                "line": 22,
                "text": "查询时沿路径走；查单词要走到有标记的节点，查前缀只要路径存在。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "每个节点先预留 26 个分支，is_end 记录这里是不是一个完整单词的结尾。"
          },
          {
            "line": 11,
            "text": "插入时把字母映射到 0 到 25，遇到空分支才创建节点；走完后标记词尾。"
          },
          {
            "line": 18,
            "text": "查询时沿相同分支走，遇到不存在的节点就立即返回 None。"
          },
          {
            "line": 27,
            "text": "search 还要检查 is_end；startsWith 只要求能走完整条前缀路径。"
          }
        ]
      }
    ]
  },
  {
    "name": "回溯",
    "questions": [
      {
        "id": 46,
        "title": "全排列",
        "slug": "permutations",
        "level": "MEDIUM",
        "cost": "时间 O(n × n!)，辅助空间 O(n)，不含输出。",
        "code": "class Solution:\n    def permute(self, nums):\n        result, path = [], []\n        # used 记录各下标是否已经用过，path 暂存这一条排列。\n        used = [False] * len(nums)\n\n        def backtracking():\n            # 选满所有数就把 path 的副本收进结果。\n            if len(path) == len(nums):\n                result.append(path[:])\n                return\n            for i, value in enumerate(nums):\n                if used[i]:\n                    continue\n                # 每层枚举一个还没用的位置，标记后把值加进 path 再递归。\n                used[i] = True\n                path.append(value)\n                backtracking()\n                # 回来后撤销本次选择，换一个值填同一位置。\n                path.pop()\n                used[i] = False\n\n        backtracking()\n        return result",
        "plain": "返回数组中互不相同的数字的所有全排列。",
        "example": {
          "input": "nums = [4, 8, 2]",
          "output": "[[4,8,2], [4,2,8], [8,4,2], [8,2,4], [2,4,8], [2,8,4]]",
          "explanation": "三个数每个都要用且只能用一次。开头有三种选法，每种开头还有两种排列。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0046.permutations.html",
        "variants": [
          {
            "title": "原地交换：逐个固定位置",
            "code": "class Solution:\n    def permute(self, nums):\n        ans = []\n        def dfs(i):\n            # 前 i 格已经固定；固定满后保存当前 nums 的副本。\n            if i == len(nums):\n                ans.append(nums[:])\n                return\n            # 把每个仍未固定的元素换到第 i 格，再递归固定下一格。返回后把交换撤销。\n            for j in range(i, len(nums)):\n                nums[i], nums[j] = nums[j], nums[i]\n                dfs(i + 1)\n                nums[i], nums[j] = nums[j], nums[i]\n        dfs(0)\n        return ans",
            "cost": "O(n·n!) 时间，O(n) 栈空间，不计结果",
            "walkthrough": [
              {
                "line": 6,
                "text": "前 i 格已经固定；固定满后保存当前 nums 的副本。"
              },
              {
                "line": 10,
                "text": "把每个仍未固定的元素换到第 i 格，再递归固定下一格。返回后把交换撤销。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 5,
            "text": "used 记录各下标是否已经用过，path 暂存这一条排列。"
          },
          {
            "line": 9,
            "text": "选满所有数就把 path 的副本收进结果。"
          },
          {
            "line": 16,
            "text": "每层枚举一个还没用的位置，标记后把值加进 path 再递归。"
          },
          {
            "line": 20,
            "text": "回来后撤销本次选择，换一个值填同一位置。"
          }
        ]
      },
      {
        "id": 78,
        "title": "子集",
        "slug": "subsets",
        "level": "MEDIUM",
        "cost": "时间 O(n × 2ⁿ)，辅助空间 O(n)，不含输出。",
        "code": "class Solution:\n    def subsets(self, nums):\n        # path 是当前已选元素，第一次调用时为空。\n        result, path = [], []\n        def backtracking(start):\n            # 每次进入递归都保存当前 path 的副本，因为中间结果也是子集。\n            result.append(path[:])\n            # 只从 start 往后挑；挑完传 i + 1，保证不会重复挑某个下标或生成同一子集。\n            for i in range(start, len(nums)):\n                path.append(nums[i])\n                backtracking(i + 1)\n                path.pop()\n        backtracking(0)\n        return result",
        "plain": "返回互不相同元素组成的数组的所有子集，包括空集。",
        "example": {
          "input": "nums = [4, 8]",
          "output": "[[], [4], [8], [4,8]]",
          "explanation": "对每个数都可以选或不选：全不选、只选其一、两个都选。把 [8,4] 调换顺序不算另一个子集。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0078.subsets.html",
        "variants": [
          {
            "title": "迭代扩展：为旧子集各生成一个新子集",
            "code": "class Solution:\n    def subsets(self, nums):\n        # 从空集开始。\n        ans = [[]]\n        for x in nums:\n            # 读到 x，就为本轮开始前已有的每个子集复制一份并加上 x；原来的子集表示不选 x。\n            for i in range(len(ans)):\n                ans.append(ans[i] + [x])\n        return ans",
            "cost": "O(n·2ⁿ) 时间和结果空间",
            "walkthrough": [
              {
                "line": 4,
                "text": "从空集开始。"
              },
              {
                "line": 7,
                "text": "读到 x，就为本轮开始前已有的每个子集复制一份并加上 x；原来的子集表示不选 x。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "path 是当前已选元素，第一次调用时为空。"
          },
          {
            "line": 7,
            "text": "每次进入递归都保存当前 path 的副本，因为中间结果也是子集。"
          },
          {
            "line": 9,
            "text": "只从 start 往后挑；挑完传 i + 1，保证不会重复挑某个下标或生成同一子集。"
          }
        ]
      },
      {
        "id": 17,
        "title": "电话号码的字母组合",
        "slug": "letter-combinations-of-a-phone-number",
        "level": "MEDIUM",
        "cost": "O(k·4ᵏ) 时间，O(k) 额外空间，不计结果",
        "code": "class Solution:\n    def letterCombinations(self, digits):\n        # keys 保存数字 2 到 9 的字母表；没有输入时直接给空列表。\n        keys = ('abc','def','ghi','jkl','mno','pqrs','tuv','wxyz')\n        if not digits:\n            return []\n        path, ans = [], []\n\n        def visit(i):\n            # visit(i) 处理第 i 位；如果所有数字都处理了，就把 path 拼成字符串。\n            if i == len(digits):\n                ans.append(''.join(path))\n                return\n            # 对这一位的每个候选，加入字母、递归处理下一位，再弹出字母供下一次尝试。\n            for char in keys[int(digits[i]) - 2]:\n                path.append(char)\n                visit(i + 1)\n                path.pop()\n\n        visit(0)\n        return ans",
        "plain": "给定由 2 到 9 组成的数字串，返回电话按键对应字母的所有组合；空串返回空列表。",
        "example": {
          "input": "digits = \"24\"",
          "output": "[\"ag\",\"ah\",\"ai\",\"bg\",\"bh\",\"bi\",\"cg\",\"ch\",\"ci\"]",
          "explanation": "电话键 2 选 a、b、c 之一，键 4 再选 g、h、i 之一。每个结果按数字顺序取两个字母。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0017.letter-combinations-of-a-phone-number.html",
        "variants": [
          {
            "title": "逐位扩展：每轮生成一批新组合",
            "code": "class Solution:\n    def letterCombinations(self, digits):\n        if not digits:\n            return []\n        keys = ('abc','def','ghi','jkl','mno','pqrs','tuv','wxyz')\n        # 先放一个空前缀；没有数字时会提前返回空列表。\n        ans = ['']\n        for d in digits:\n            # 每读一位，把这一位每个字母分别接到每个旧前缀后，整批替换 ans。\n            ans = [s + c for s in ans for c in keys[int(d) - 2]]\n        return ans",
            "cost": "O(k·4ᵏ) 时间及最坏空间；k 为数字串长度",
            "walkthrough": [
              {
                "line": 7,
                "text": "先放一个空前缀；没有数字时会提前返回空列表。"
              },
              {
                "line": 10,
                "text": "每读一位，把这一位每个字母分别接到每个旧前缀后，整批替换 ans。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "keys 保存数字 2 到 9 的字母表；没有输入时直接给空列表。"
          },
          {
            "line": 11,
            "text": "visit(i) 处理第 i 位；如果所有数字都处理了，就把 path 拼成字符串。"
          },
          {
            "line": 15,
            "text": "对这一位的每个候选，加入字母、递归处理下一位，再弹出字母供下一次尝试。"
          }
        ]
      },
      {
        "id": 39,
        "title": "组合总和",
        "slug": "combination-sum",
        "level": "MEDIUM",
        "cost": "搜索结点数乘以候选遍历与输出开销；递归深度至多 target/min(candidates)",
        "code": "class Solution:\n    def combinationSum(self, candidates, target):\n        # 先排序；path 存选过的数字，left 是还差多少。\n        nums = sorted(candidates)\n        path, ans = [], []\n        def dfs(start, left):\n            # 差值为零，复制 path 作为一个答案。\n            if left == 0:\n                ans.append(path[:])\n                return\n            for i in range(start, len(nums)):\n                # 候选值超过 left 时可以结束本轮，因为后面只会更大。\n                if nums[i] > left:\n                    break\n                path.append(nums[i])\n                # 选了下标 i 后仍从 i 开始下一层，所以同一个数还能用；回来撤销本次选择。\n                dfs(i, left - nums[i])\n                path.pop()\n        dfs(0, target)\n        return ans",
        "plain": "从不重复的正整数候选中选若干数凑成目标，每个数可用多次，返回不重复组合。",
        "example": {
          "input": "candidates = [2, 4, 5]；target = 8",
          "output": "[[2,2,2,2], [2,2,4], [4,4]]",
          "explanation": "可以重复拿同一个数。2+2+4 和 4+2+2 算同一组；5 虽然没超 8，但剩下 3 凑不出。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0039.combination-sum.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "先排序；path 存选过的数字，left 是还差多少。"
          },
          {
            "line": 8,
            "text": "差值为零，复制 path 作为一个答案。"
          },
          {
            "line": 13,
            "text": "候选值超过 left 时可以结束本轮，因为后面只会更大。"
          },
          {
            "line": 17,
            "text": "选了下标 i 后仍从 i 开始下一层，所以同一个数还能用；回来撤销本次选择。"
          }
        ]
      },
      {
        "id": 22,
        "title": "括号生成",
        "slug": "generate-parentheses",
        "level": "MEDIUM",
        "cost": "O(n·Cₙ) 时间，O(n) 空间，不计结果；Cₙ 是第 n 个卡特兰数",
        "code": "class Solution:\n    def generateParenthesis(self, n):\n        ans, path = [], []\n        # l、r 是已经放入的左右括号数；当右括号用完时，左右都正好用了 n 个。\n        def dfs(l, r):\n            if r == n:\n                ans.append(''.join(path))\n                return\n            # 左括号还有余额就试放一个，递归回来撤销。\n            if l < n:\n                path.append('(')\n                dfs(l + 1, r)\n                path.pop()\n            # 右括号只有在前面有多出的左括号时才能放；两种选择都试完后，ans 就装着所有合法结果。\n            if r < l:\n                path.append(')')\n                dfs(l, r + 1)\n                path.pop()\n        dfs(0, 0)\n        return ans",
        "plain": "生成由 n 对括号构成的所有合法字符串。",
        "example": {
          "input": "n = 2",
          "output": "[\"(())\", \"()()\"]",
          "explanation": "两对括号既能一层套一层，也能并排放。)(() 虽然左右数量相同，但最开始的右括号找不到配对对象。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0022.generate-parentheses.html",
        "walkthrough": [
          {
            "line": 5,
            "text": "l、r 是已经放入的左右括号数；当右括号用完时，左右都正好用了 n 个。"
          },
          {
            "line": 10,
            "text": "左括号还有余额就试放一个，递归回来撤销。"
          },
          {
            "line": 15,
            "text": "右括号只有在前面有多出的左括号时才能放；两种选择都试完后，ans 就装着所有合法结果。"
          }
        ]
      },
      {
        "id": 79,
        "title": "单词搜索",
        "slug": "word-search",
        "level": "MEDIUM",
        "cost": "O(mn·4·3^(L−1)) 时间，O(L) 空间",
        "code": "class Solution:\n    def exist(self, board, word):\n        m, n = len(board), len(board[0])\n        def dfs(i, j, k):\n            # dfs 先检查坐标和第 k 个字母；不匹配直接返回，匹配到最后一个就成功。\n            if not (0 <= i < m and 0 <= j < n) or board[i][j] != word[k]:\n                return False\n            if k == len(word) - 1:\n                return True\n            old = board[i][j]\n            # 暂时盖住这个格子，再试四个方向，从 k + 1 继续。\n            board[i][j] = None\n            found = (dfs(i+1,j,k+1) or dfs(i-1,j,k+1)\n                     or dfs(i,j+1,k+1) or dfs(i,j-1,k+1))\n            # 无论有没有找到都恢复格子；外层让每个格子都可以当起点。\n            board[i][j] = old\n            return found\n        return any(dfs(i, j, 0) for i in range(m) for j in range(n))",
        "plain": "判断网格能否沿上下左右相邻格拼出给定单词，同一格不能重复使用。",
        "example": {
          "input": "board = [[\"A\",\"B\"], [\"D\",\"C\"]]；word = \"ABCA\"",
          "output": "False",
          "explanation": "可以从 A 向右读 B，再向下读 C；但最后一个 A 无法从 C 走到。不能斜走，也不能回头重复用最初那格的 A。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0079.word-search.html",
        "walkthrough": [
          {
            "line": 6,
            "text": "dfs 先检查坐标和第 k 个字母；不匹配直接返回，匹配到最后一个就成功。"
          },
          {
            "line": 12,
            "text": "暂时盖住这个格子，再试四个方向，从 k + 1 继续。"
          },
          {
            "line": 16,
            "text": "无论有没有找到都恢复格子；外层让每个格子都可以当起点。"
          }
        ]
      },
      {
        "id": 131,
        "title": "分割回文串",
        "slug": "palindrome-partitioning",
        "level": "MEDIUM",
        "cost": "O(n²·2ⁿ) 时间上界，O(n) 额外空间，不计结果",
        "code": "class Solution:\n    def partition(self, s):\n        # path 保存已经切下的回文段，ans 装所有切法。\n        path, ans = [], []\n\n        def visit(start):\n            # 如果 start 已经到末尾，这种切法就完整了，记录副本。\n            if start == len(s):\n                ans.append(path[:])\n                return\n            for end in range(start + 1, len(s) + 1):\n                # 从 start 试不同的结束位置，只在片段等于其反转时选它。\n                piece = s[start:end]\n                if piece == piece[::-1]:\n                    path.append(piece)\n                    # 递归继续切余下字符串；回来弹出这一段，再试更长的片段。\n                    visit(end)\n                    path.pop()\n\n        visit(0)\n        return ans",
        "plain": "枚举把字符串切成若干非空回文连续片段的所有方案。",
        "example": {
          "input": "s = \"noon\"",
          "output": "[[\"n\",\"o\",\"o\",\"n\"], [\"n\",\"oo\",\"n\"], [\"noon\"]]",
          "explanation": "每一刀都切出连续片段，而且每段倒着读都一样。整串不切也是合法的一种。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0131.palindrome-partitioning.html",
        "variants": [
          {
            "title": "回溯 + 动态规划预判回文",
            "code": "class Solution:\n    def partition(self, s):\n        n = len(s)\n        # 先做二维表：从后往前枚举左端点，首尾相同且内部回文就标 True。\n        pal = [[False] * n for _ in range(n)]\n        for i in reversed(range(n)):\n            for j in range(i, n):\n                pal[i][j] = s[i] == s[j] and (j - i < 2 or pal[i+1][j-1])\n        ans, path = [], []\n        def dfs(i):\n            # 走到末尾才保存完整切法；递归回来要弹出当次片段。\n            if i == n:\n                ans.append(path[:])\n                return\n            for j in range(i, n):\n                # 回溯枚举当前片段的右端；查表通过才选中，递归切剩余片段。\n                if pal[i][j]:\n                    path.append(s[i:j+1])\n                    dfs(j + 1)\n                    path.pop()\n        dfs(0)\n        return ans",
            "cost": "最坏 O(n·2ⁿ) 时间，O(n²) 额外空间，不计结果",
            "walkthrough": [
              {
                "line": 5,
                "text": "先做二维表：从后往前枚举左端点，首尾相同且内部回文就标 True。"
              },
              {
                "line": 17,
                "text": "回溯枚举当前片段的右端；查表通过才选中，递归切剩余片段。"
              },
              {
                "line": 12,
                "text": "走到末尾才保存完整切法；递归回来要弹出当次片段。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "path 保存已经切下的回文段，ans 装所有切法。"
          },
          {
            "line": 8,
            "text": "如果 start 已经到末尾，这种切法就完整了，记录副本。"
          },
          {
            "line": 13,
            "text": "从 start 试不同的结束位置，只在片段等于其反转时选它。"
          },
          {
            "line": 17,
            "text": "递归继续切余下字符串；回来弹出这一段，再试更长的片段。"
          }
        ]
      },
      {
        "id": 51,
        "title": "N 皇后",
        "slug": "n-queens",
        "level": "HARD",
        "cost": "至多 O(n·n! + Rn²) 时间，O(n) 空间，不计 R 个结果",
        "code": "class Solution:\n    def solveNQueens(self, n):\n        # 分别记已占用的列、两种对角线；path 保存每行选择的列号。\n        cols, a, b = set(), set(), set()\n        path, ans = [], []\n        def dfs(r):\n            # 每行都放好时，把各行列号转换为带 Q 的字符串。\n            if r == n:\n                ans.append(['.' * c + 'Q' + '.' * (n-c-1) for c in path])\n                return\n            for c in range(n):\n                # 在第 r 行试每一列；列 c、对角线 r - c 和 r + c 中有冲突就跳过。\n                if c in cols or r-c in a or r+c in b:\n                    continue\n                cols.add(c)\n                a.add(r-c)\n                b.add(r+c)\n                path.append(c)\n                # 没有冲突就登记并递归下一行；返回后撤销登记，继续试下一列。\n                dfs(r + 1)\n                path.pop()\n                cols.remove(c)\n                a.remove(r-c)\n                b.remove(r+c)\n        dfs(0)\n        return ans",
        "plain": "在 n×n 棋盘上放置 n 个互不攻击的皇后，列出所有棋盘。",
        "example": {
          "input": "n = 4",
          "output": "两种棋盘，其中一种：[ \".Q..\", \"...Q\", \"Q...\", \"..Q.\" ]",
          "explanation": "棋盘每行一个 Q，列也不冲突；任何两个 Q 都不在同一条斜线上。实际返回所有合法棋盘。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0051.n-queens.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "分别记已占用的列、两种对角线；path 保存每行选择的列号。"
          },
          {
            "line": 8,
            "text": "每行都放好时，把各行列号转换为带 Q 的字符串。"
          },
          {
            "line": 13,
            "text": "在第 r 行试每一列；列 c、对角线 r - c 和 r + c 中有冲突就跳过。"
          },
          {
            "line": 20,
            "text": "没有冲突就登记并递归下一行；返回后撤销登记，继续试下一列。"
          }
        ]
      }
    ]
  },
  {
    "name": "二分查找",
    "questions": [
      {
        "id": 35,
        "title": "搜索插入位置",
        "slug": "search-insert-position",
        "level": "EASY",
        "cost": "O(log n) 时间，O(1) 空间",
        "code": "class Solution:\n    def searchInsert(self, nums, target):\n        # 先把搜索边界设为 0 和 len(nums)，后者允许插在最末尾。\n        l, r = 0, len(nums)\n        while l < r:\n            m = (l+r)//2\n            # 中点值小于目标时排除中点及左边；否则把右界移到中点，保留它作为候选。\n            if nums[m] < target:\n                l = m+1\n            else:\n                r = m\n        # 两界重合时是第一个不小于 target 的位置，也是应返回的插入位置。\n        return l",
        "plain": "给定严格升序数组，求目标位置；若目标不在数组中，求保持有序的插入位置。",
        "example": {
          "input": "nums = [2, 6, 9, 14]；target = 7",
          "output": "2",
          "explanation": "7 不在数组里，应该插在 6 和 9 中间。9 原来所在的下标 2 就是插入点。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0035.search-insert-position.html",
        "variants": [
          {
            "title": "闭区间二分",
            "cost": "O(log n) 时间，O(1) 空间",
            "code": "class Solution:\n    def searchInsert(self, nums, target):\n        # 闭区间包含两个端点，始终用 mid ± 1 排除已比较的位置。\n        left, right = 0, len(nums) - 1\n        while left <= right:\n            mid = (left + right) // 2\n            if nums[mid] == target:\n                return mid\n            if nums[mid] < target:\n                left = mid + 1\n            else:\n                right = mid - 1\n        # 命中时直接返回 mid；没命中时区间收空，left 就是该插入的位置。\n        return left",
            "walkthrough": [
              {
                "line": 4,
                "text": "闭区间包含两个端点，始终用 mid ± 1 排除已比较的位置。"
              },
              {
                "line": 14,
                "text": "命中时直接返回 mid；没命中时区间收空，left 就是该插入的位置。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "先把搜索边界设为 0 和 len(nums)，后者允许插在最末尾。"
          },
          {
            "line": 8,
            "text": "中点值小于目标时排除中点及左边；否则把右界移到中点，保留它作为候选。"
          },
          {
            "line": 13,
            "text": "两界重合时是第一个不小于 target 的位置，也是应返回的插入位置。"
          }
        ]
      },
      {
        "id": 74,
        "title": "搜索二维矩阵",
        "slug": "search-a-2d-matrix",
        "level": "MEDIUM",
        "cost": "O(log(mn)) 时间，O(1) 空间",
        "code": "class Solution:\n    def searchMatrix(self, matrix, target):\n        # 把矩阵当成有 len(matrix) × n 项的有序数组，n 是列数。\n        n = len(matrix[0])\n        l, r = 0, len(matrix)*n - 1\n        while l <= r:\n            m = (l+r)//2\n            # 虚拟下标 m 对应行 m // n、列 m % n，直接读矩阵就行。\n            x = matrix[m//n][m%n]\n            # 中点命中立即返回；否则按大小缩小虚拟区间，找不到返回 False。\n            if x == target:\n                return True\n            if x < target:\n                l = m+1\n            else:\n                r = m-1\n        return False",
        "plain": "在每行升序、下一行首元素大于上一行尾元素的矩阵中判断目标是否存在。",
        "example": {
          "input": "matrix = [[2,4,7], [9,12,18]]；target = 8",
          "output": "False",
          "explanation": "7 是第一行最大值，9 是第二行最小值，中间没别的格子；夹在中间的 8 不存在。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0074.search-a-2d-matrix.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "把矩阵当成有 len(matrix) × n 项的有序数组，n 是列数。"
          },
          {
            "line": 9,
            "text": "虚拟下标 m 对应行 m // n、列 m % n，直接读矩阵就行。"
          },
          {
            "line": 11,
            "text": "中点命中立即返回；否则按大小缩小虚拟区间，找不到返回 False。"
          }
        ]
      },
      {
        "id": 34,
        "title": "在排序数组中查找元素的第一个和最后一个位置",
        "slug": "find-first-and-last-position-of-element-in-sorted-array",
        "level": "MEDIUM",
        "cost": "时间 O(log n)，空间 O(1)。",
        "code": "class Solution:\n    def searchRange(self, nums, target):\n        # edge 在闭区间做二分，answer 起初为 -1；find_first\n        # 决定找哪一端。\n        def edge(find_first):\n            left, right, answer = 0, len(nums) - 1, -1\n            while left <= right:\n                mid = (left + right) // 2\n                # 命中后先记录 mid。找最左时继续往左搜，找最右时往右搜。\n                if nums[mid] == target:\n                    answer = mid\n                    if find_first:\n                        right = mid - 1\n                    else:\n                        left = mid + 1\n                # 没命中时照普通二分缩小区间。最后分别调用两次，得到左右端点。\n                elif nums[mid] < target:\n                    left = mid + 1\n                else:\n                    right = mid - 1\n            return answer\n\n        return [edge(True), edge(False)]",
        "plain": "返回目标值在有序数组中首次和末次出现的下标；找不到则返回 [−1,−1]。",
        "example": {
          "input": "nums = [1, 4, 4, 4, 9, 12]；target = 4",
          "output": "[1, 3]",
          "explanation": "三个 4 占据下标 1、2、3；只交最左、最右的下标，不用列出中间每个位置。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0034.find-first-and-last-position-of-element-in-sorted-array.html",
        "variants": [
          {
            "title": "库函数：bisect 查左右边界",
            "code": "class Solution:\n    def searchRange(self, nums, target):\n        from bisect import bisect_left, bisect_right\n        # 找到第一个大于等于 target 的位置；如果不是 target，直接返回两个 -1。\n        left = bisect_left(nums, target)\n        if left == len(nums) or nums[left] != target:\n            return [-1, -1]\n        # bisect_right 给第一个严格大于目标的位置，减一得到右端点。\n        return [left, bisect_right(nums, target) - 1]",
            "cost": "O(log n) 时间，O(1) 空间",
            "walkthrough": [
              {
                "line": 5,
                "text": "找到第一个大于等于 target 的位置；如果不是 target，直接返回两个 -1。"
              },
              {
                "line": 9,
                "text": "bisect_right 给第一个严格大于目标的位置，减一得到右端点。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 5,
            "text": "edge 在闭区间做二分，answer 起初为 -1；find_first 决定找哪一端。"
          },
          {
            "line": 10,
            "text": "命中后先记录 mid。找最左时继续往左搜，找最右时往右搜。"
          },
          {
            "line": 17,
            "text": "没命中时照普通二分缩小区间。最后分别调用两次，得到左右端点。"
          }
        ]
      },
      {
        "id": 33,
        "title": "搜索旋转排序数组",
        "slug": "search-in-rotated-sorted-array",
        "level": "MEDIUM",
        "cost": "O(log n) 时间，O(1) 空间",
        "code": "class Solution:\n    def search(self, nums, target):\n        l, r = 0, len(nums)-1\n        while l <= r:\n            m = (l+r)//2\n            # 先检查旋转数组的中点，命中直接返回。\n            if nums[m] == target:\n                return m\n            # 左端不大于中点表示左半有序；看目标是否在左半的值域，再决定往哪边搜。\n            if nums[l] <= nums[m]:\n                if nums[l] <= target < nums[m]:\n                    r = m-1\n                else:\n                    l = m+1\n            # 左半不是有序段时，右半有序；同样用值域决定方向。区间空了返回 -1。\n            elif nums[m] < target <= nums[r]:\n                l = m+1\n            else:\n                r = m-1\n        return -1",
        "plain": "在由无重复升序数组旋转得到的数组中搜索目标，不存在则返回 −1。",
        "example": {
          "input": "nums = [12, 16, 2, 5, 8]；target = 5",
          "output": "3",
          "explanation": "原本从小到大的数从别处接上了；5 目前在从 0 开始数的下标 3，答案按旋转后的数组算。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0033.search-in-rotated-sorted-array.html",
        "walkthrough": [
          {
            "line": 7,
            "text": "先检查旋转数组的中点，命中直接返回。"
          },
          {
            "line": 10,
            "text": "左端不大于中点表示左半有序；看目标是否在左半的值域，再决定往哪边搜。"
          },
          {
            "line": 16,
            "text": "左半不是有序段时，右半有序；同样用值域决定方向。区间空了返回 -1。"
          }
        ]
      },
      {
        "id": 153,
        "title": "寻找旋转排序数组中的最小值",
        "slug": "find-minimum-in-rotated-sorted-array",
        "level": "MEDIUM",
        "cost": "O(log n) 时间，O(1) 空间",
        "code": "class Solution:\n    def findMin(self, nums):\n        # l、r 包住可能的最小值。\n        l, r = 0, len(nums)-1\n        while l < r:\n            m = (l+r)//2\n            # 如果中点比右端大，最小值一定在中点右边；否则它在中点或中点左侧。\n            if nums[m] > nums[r]:\n                l = m+1\n            else:\n                r = m\n        # 不断缩小候选范围，重合后返回这个位置的值。\n        return nums[l]",
        "plain": "在元素互不相同的旋转升序数组中求最小元素。",
        "example": {
          "input": "nums = [9, 12, 15, 2, 6]",
          "output": "2",
          "explanation": "有序序列把一截挪到前面后，最小值不一定还在开头；这里从 15 跌到 2。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0153.find-minimum-in-rotated-sorted-array.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "l、r 包住可能的最小值。"
          },
          {
            "line": 8,
            "text": "如果中点比右端大，最小值一定在中点右边；否则它在中点或中点左侧。"
          },
          {
            "line": 13,
            "text": "不断缩小候选范围，重合后返回这个位置的值。"
          }
        ]
      },
      {
        "id": 4,
        "title": "寻找两个正序数组的中位数",
        "slug": "median-of-two-sorted-arrays",
        "level": "HARD",
        "cost": "O(log(m+n)) 时间，O(1) 空间",
        "code": "class Solution:\n    def findMedianSortedArrays(self, nums1, nums2):\n        # kth(k) 用 a、b 标记两个数组中还没被排除的起点。\n        def kth(k):\n            a = b = 0\n            while True:\n                # 一个数组耗尽，就从另一个数组直接取剩余第 k 小；k 为 1 时比较两个起点即可。\n                if a == len(nums1):\n                    return nums2[b + k - 1]\n                if b == len(nums2):\n                    return nums1[a + k - 1]\n                if k == 1:\n                    return min(nums1[a], nums2[b])\n                i = min(len(nums1), a + k // 2)\n                j = min(len(nums2), b + k // 2)\n                # 比较两段各自最多 k // 2 项的末尾，丢掉末尾较小的那段，并按实际丢掉的数量减小\n                # k。\n                if nums1[i - 1] <= nums2[j - 1]:\n                    k -= i - a\n                    a = i\n                else:\n                    k -= j - b\n                    b = j\n\n        n = len(nums1) + len(nums2)\n        # 两个数组总数为奇数时取正中间，偶数时取中间两个值的平均。\n        middle = kth(n // 2 + 1)\n        return middle if n % 2 else (kth(n // 2) + middle) / 2",
        "plain": "求两个升序数组合并后的中位数，要求对数级时间。",
        "example": {
          "input": "nums1 = [2, 8]；nums2 = [4, 10, 12, 20]",
          "output": "9.0",
          "explanation": "想象把两组混成排序后的 2、4、8、10、12、20。共六个数，取中间两个 8 和 10 的平均。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0004.median-of-two-sorted-arrays.html",
        "variants": [
          {
            "title": "二分切口：直接寻找左右两半的分界",
            "code": "class Solution:\n    def findMedianSortedArrays(self, nums1, nums2):\n        # 先确保 a 比 b 短，在 a 上找切口 i；j 由左边总共所需的元素数算出。\n        a, b = nums1, nums2\n        if len(a) > len(b):\n            a, b = b, a\n        m, n = len(a), len(b)\n        l, r = 0, m\n        while l <= r:\n            i = (l+r)//2\n            j = (m+n+1)//2 - i\n            # 取两个切口两侧的相邻值，碰到空的一侧用正负无穷表示。\n            al = a[i-1] if i else float('-inf')\n            ar = a[i] if i < m else float('inf')\n            bl = b[j-1] if j else float('-inf')\n            br = b[j] if j < n else float('inf')\n            # 左侧最大值如果高过另一个数组的右侧，就调整切口。两边都满足后，用边界值求奇数或偶数个元\n            # 素的中位数。\n            if al > br:\n                r = i-1\n            elif bl > ar:\n                l = i+1\n            elif (m+n) % 2:\n                return max(al, bl)\n            else:\n                return (max(al, bl) + min(ar, br)) / 2",
            "cost": "O(log(min(m,n)+1)) 时间，O(1) 空间",
            "walkthrough": [
              {
                "line": 4,
                "text": "先确保 a 比 b 短，在 a 上找切口 i；j 由左边总共所需的元素数算出。"
              },
              {
                "line": 13,
                "text": "取两个切口两侧的相邻值，碰到空的一侧用正负无穷表示。"
              },
              {
                "line": 19,
                "text": "左侧最大值如果高过另一个数组的右侧，就调整切口。两边都满足后，用边界值求奇数或偶数个元素的中位数。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "kth(k) 用 a、b 标记两个数组中还没被排除的起点。"
          },
          {
            "line": 8,
            "text": "一个数组耗尽，就从另一个数组直接取剩余第 k 小；k 为 1 时比较两个起点即可。"
          },
          {
            "line": 18,
            "text": "比较两段各自最多 k // 2 项的末尾，丢掉末尾较小的那段，并按实际丢掉的数量减小 k。"
          },
          {
            "line": 27,
            "text": "两个数组总数为奇数时取正中间，偶数时取中间两个值的平均。"
          }
        ]
      }
    ]
  },
  {
    "name": "栈",
    "questions": [
      {
        "id": 20,
        "title": "有效的括号",
        "slug": "valid-parentheses",
        "level": "EASY",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def isValid(self, s):\n        # 奇数个括号不可能配成对，先排除。\n        if len(s) % 2:\n            return False\n        pairs = {'(': ')', '[': ']', '{': '}'}\n        stack = []\n        for char in s:\n            if char in pairs:\n                # 遇到左括号，就把它期待的右括号压栈。\n                stack.append(pairs[char])\n            # 遇到右括号就取出栈顶核对；栈空或对不上就失败。读完后栈也必须为空。\n            elif not stack or stack.pop() != char:\n                return False\n        return not stack",
        "plain": "判断只含三类括号的字符串是否合法匹配。",
        "example": {
          "input": "s = \"{[()]}()\"",
          "output": "True",
          "explanation": "从里面先合上圆括号，再合方括号，最后合花括号。末尾新的一对圆括号也配好了。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0020.valid-parentheses.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "奇数个括号不可能配成对，先排除。"
          },
          {
            "line": 11,
            "text": "遇到左括号，就把它期待的右括号压栈。"
          },
          {
            "line": 13,
            "text": "遇到右括号就取出栈顶核对；栈空或对不上就失败。读完后栈也必须为空。"
          }
        ]
      },
      {
        "id": 155,
        "title": "最小栈",
        "slug": "min-stack",
        "level": "MEDIUM",
        "cost": "每次 O(1) 时间，O(n) 空间",
        "code": "class MinStack:\n    def __init__(self):\n        self.stack = []\n        # stack 装实际数值；min_stack 在相同深度记下当时的最小值。\n        self.min_stack = []\n\n    def push(self, val):\n        self.stack.append(val)\n        # push 加入新值，再比较它与旧最小值，把较小者压入 min_stack。\n        minimum = min(val, self.min_stack[-1]) if self.min_stack else val\n        self.min_stack.append(minimum)\n\n    # pop 同时弹两个栈，去掉的数据和当时记录的最小值一起作废。\n    def pop(self):\n        self.stack.pop()\n        self.min_stack.pop()\n\n    # top 从值栈读取，getMin 从最小值栈读取，直接看栈顶即可。\n    def top(self):\n        return self.stack[-1]\n\n    def getMin(self):\n        return self.min_stack[-1]",
        "plain": "实现支持 push、pop、top 和常数时间取最小值的栈。",
        "example": {
          "input": "push(4)，push(1)，push(3)，getMin()，pop()，pop()，top()，getMin()",
          "output": "查询结果依次为 1、4、4",
          "explanation": "先入 4、1、3，最小是 1。弹出两次会先去掉 3 再去掉 1，剩下 4 同时是栈顶和最小值。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0155.min-stack.html",
        "variants": [
          {
            "title": "单栈：把数值和最小值放在同一个元组",
            "code": "class MinStack:\n    def __init__(self):\n        self.stack = []\n\n    def push(self, val):\n        # 每个栈项同时存数值和入栈时的最小值。\n        low = min(val, self.stack[-1][1]) if self.stack else val\n        self.stack.append((val, low))\n\n    # 弹掉最上层时，下一层记录就重新生效；查询只看同一个元组的不同字段。\n    def pop(self):\n        self.stack.pop()\n\n    def top(self):\n        return self.stack[-1][0]\n\n    def getMin(self):\n        return self.stack[-1][1]",
            "cost": "每次 O(1) 时间，O(n) 空间",
            "walkthrough": [
              {
                "line": 7,
                "text": "每个栈项同时存数值和入栈时的最小值。"
              },
              {
                "line": 11,
                "text": "弹掉最上层时，下一层记录就重新生效；查询只看同一个元组的不同字段。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 5,
            "text": "stack 装实际数值；min_stack 在相同深度记下当时的最小值。"
          },
          {
            "line": 10,
            "text": "push 加入新值，再比较它与旧最小值，把较小者压入 min_stack。"
          },
          {
            "line": 14,
            "text": "pop 同时弹两个栈，去掉的数据和当时记录的最小值一起作废。"
          },
          {
            "line": 19,
            "text": "top 从值栈读取，getMin 从最小值栈读取，直接看栈顶即可。"
          }
        ]
      },
      {
        "id": 394,
        "title": "字符串解码",
        "slug": "decode-string",
        "level": "MEDIUM",
        "cost": "O(n + W + L²) 时间上界，O(n+W) 空间；W 为各嵌套展开长度之和，L 为输出长度",
        "code": "class Solution:\n    def decodeString(self, s):\n        # 用两个栈分别保存外层的重复次数和外层字符串。\n        repetitions, prefixes = [], []\n        current, number = '', 0\n        for char in s:\n            # 遇到数字就累加到 number，支持多位数；普通字母直接追加到 current。\n            if char.isdigit():\n                number = number * 10 + int(char)\n            # 开始一层时存起外层的字符串和次数，清空当前层。\n            elif char == '[':\n                repetitions.append(number)\n                prefixes.append(current)\n                current, number = '', 0\n            # 结束一层时弹出前缀和次数，把本层内容重复后接回前缀；读完返回 current。\n            elif char == ']':\n                current = prefixes.pop() + current * repetitions.pop()\n            else:\n                current += char\n        return current",
        "plain": "解码 k[片段] 形式的字符串，括号可以嵌套。",
        "example": {
          "input": "s = \"2[x3[y]]z\"",
          "output": "\"xyyyxyyyz\"",
          "explanation": "先把 3[y] 变成 yyy，得到 xyyy；整段重复两次，最后接外面的 z。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0394.decode-string.html",
        "variants": [
          {
            "title": "单栈：把外层片段和次数一起保存",
            "code": "class Solution:\n    def decodeString(self, s):\n        stack, parts, count = [], [], 0\n        for c in s:\n            # 连续数字积成次数；普通字符追加到当前片段列表。\n            if c.isdigit():\n                count = count * 10 + int(c)\n            elif c == '[':\n                # 见到左括号时把外层片段和次数一起压栈，开启空的新层。\n                stack.append((parts, count))\n                parts, count = [], 0\n            elif c == ']':\n                # 见到右括号就恢复外层，将本层拼起来重复 k 次并追加。\n                parent, k = stack.pop()\n                parent.append(''.join(parts) * k)\n                parts = parent\n            else:\n                parts.append(c)\n        return ''.join(parts)",
            "cost": "O(n+W) 时间，O(n+W) 空间；W 为各层展开长度的总和",
            "walkthrough": [
              {
                "line": 6,
                "text": "连续数字积成次数；普通字符追加到当前片段列表。"
              },
              {
                "line": 10,
                "text": "见到左括号时把外层片段和次数一起压栈，开启空的新层。"
              },
              {
                "line": 14,
                "text": "见到右括号就恢复外层，将本层拼起来重复 k 次并追加。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "用两个栈分别保存外层的重复次数和外层字符串。"
          },
          {
            "line": 8,
            "text": "遇到数字就累加到 number，支持多位数；普通字母直接追加到 current。"
          },
          {
            "line": 11,
            "text": "开始一层时存起外层的字符串和次数，清空当前层。"
          },
          {
            "line": 16,
            "text": "结束一层时弹出前缀和次数，把本层内容重复后接回前缀；读完返回 current。"
          }
        ]
      },
      {
        "id": 739,
        "title": "每日温度",
        "slug": "daily-temperatures",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def dailyTemperatures(self, temperatures):\n        # 等待天数先设为零，栈存还没等到更暖天气的日期下标。\n        ans = [0] * len(temperatures)\n        stack = []\n        for i, t in enumerate(temperatures):\n            # 今天更暖时，持续弹出比今天冷的日期；今天下标减旧下标就是等待天数。\n            while stack and t > temperatures[stack[-1]]:\n                j = stack.pop()\n                ans[j] = i-j\n            # 当前日期也要等未来的温度，所以最后入栈；没被弹出的答案仍是 0。\n            stack.append(i)\n        return ans",
        "plain": "对每一天求首次遇到更暖天气还需等几天，若以后没有更暖的一天则为零。",
        "example": {
          "input": "temperatures = [64, 66, 66, 63, 69]",
          "output": "[1, 3, 2, 1, 0]",
          "explanation": "第一个 66 得等到 69 才算变暖，另一个 66 不算。最后一天之后没有记录，所以填 0。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0739.daily-temperatures.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "等待天数先设为零，栈存还没等到更暖天气的日期下标。"
          },
          {
            "line": 8,
            "text": "今天更暖时，持续弹出比今天冷的日期；今天下标减旧下标就是等待天数。"
          },
          {
            "line": 12,
            "text": "当前日期也要等未来的温度，所以最后入栈；没被弹出的答案仍是 0。"
          }
        ]
      },
      {
        "id": 84,
        "title": "柱状图中最大的矩形",
        "slug": "largest-rectangle-in-histogram",
        "level": "HARD",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def largestRectangleArea(self, heights):\n        # 栈里保存尚未遇到更低柱子的下标；循环末尾虚拟补一根高为零的柱子结账。\n        stack, best = [], 0\n        for i in range(len(heights)+1):\n            h = heights[i] if i < len(heights) else 0\n            # 遇到更矮的柱子时弹出旧柱，当前 i 是右边界；新的栈顶是左边界，没有则用 -1。\n            while stack and heights[stack[-1]] > h:\n                height = heights[stack.pop()]\n                left = stack[-1] if stack else -1\n                # 旧柱作为矩形高度，中间能用 i - left - 1 格；用面积更新\n                # best，再让当前柱下标入栈。\n                best = max(best, height * (i-left-1))\n            stack.append(i)\n        return best",
        "plain": "宽度均为 1 的柱状图里，求横跨连续柱子的最大矩形面积。",
        "example": {
          "input": "heights = [3, 4, 2, 4]",
          "output": "8",
          "explanation": "横跨四根柱时最矮的是 2，可以放宽 4、高 2 的矩形，面积 8；再增高就必须缩小宽度。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0084.largest-rectangle-in-histogram.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "栈里保存尚未遇到更低柱子的下标；循环末尾虚拟补一根高为零的柱子结账。"
          },
          {
            "line": 8,
            "text": "遇到更矮的柱子时弹出旧柱，当前 i 是右边界；新的栈顶是左边界，没有则用 -1。"
          },
          {
            "line": 13,
            "text": "旧柱作为矩形高度，中间能用 i - left - 1 格；用面积更新 best，再让当前柱下标入栈。"
          }
        ]
      }
    ]
  },
  {
    "name": "堆",
    "questions": [
      {
        "id": 215,
        "title": "数组中的第K个最大元素",
        "slug": "kth-largest-element-in-an-array",
        "level": "MEDIUM",
        "cost": "O(n log(k+1)) 时间，O(k) 空间",
        "code": "class Solution:\n    def findKthLargest(self, nums, k):\n        from heapq import heapify, heapreplace\n\n        # 先把前 k 个数建成小顶堆，堆顶是其中最小的数。\n        heap = nums[:k]\n        heapify(heap)\n        for i in range(k, len(nums)):\n            # 用剩下的数挑战堆顶；比它大才替换，堆里便总保留已扫过的最大 k 个。\n            if nums[i] > heap[0]:\n                heapreplace(heap, nums[i])\n        # 扫描结束后，第 k 大正好是这 k 个数里的最小值。\n        return heap[0]",
        "plain": "把数字想象成从大到小排队，要找队伍里第 k 位站的是什么数。两个一样大的数仍各占一个位置，所以不用先去重。",
        "example": {
          "input": "nums = [8, 2, 8, 4, 1]；k = 2",
          "output": "8",
          "explanation": "按从大到小排是 8、8、4、2、1。两个 8 占两个名次，因此第二大仍是 8。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0215.kth-largest-element-in-an-array.html",
        "variants": [
          {
            "title": "随机快速选择",
            "cost": "期望 O(n) 时间，最坏 O(n²)，O(1) 空间",
            "code": "class Solution:\n    def findKthLargest(self, nums, k):\n        from random import randint\n\n        # 把第 k 大换算成升序目标下标。\n        target = len(nums) - k\n        lo, hi = 0, len(nums) - 1\n        while lo <= hi:\n            # 随机找分界值，把当前范围分成小于、等于、大于 pivot 三段。\n            pivot = nums[randint(lo, hi)]\n            a = i = lo\n            b = hi\n            while i <= b:\n                if nums[i] < pivot:\n                    nums[a], nums[i] = nums[i], nums[a]\n                    a += 1\n                    i += 1\n                elif nums[i] > pivot:\n                    nums[b], nums[i] = nums[i], nums[b]\n                    b -= 1\n                else:\n                    i += 1\n            # 目标落在等值段时返回 pivot，否则只继续处理可能包含目标的那半段。\n            if a <= target <= b:\n                return pivot\n            if target < a:\n                hi = a - 1\n            else:\n                lo = b + 1",
            "walkthrough": [
              {
                "line": 6,
                "text": "把第 k 大换算成升序目标下标。"
              },
              {
                "line": 10,
                "text": "随机找分界值，把当前范围分成小于、等于、大于 pivot 三段。"
              },
              {
                "line": 24,
                "text": "目标落在等值段时返回 pivot，否则只继续处理可能包含目标的那半段。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 6,
            "text": "先把前 k 个数建成小顶堆，堆顶是其中最小的数。"
          },
          {
            "line": 10,
            "text": "用剩下的数挑战堆顶；比它大才替换，堆里便总保留已扫过的最大 k 个。"
          },
          {
            "line": 13,
            "text": "扫描结束后，第 k 大正好是这 k 个数里的最小值。"
          }
        ]
      },
      {
        "id": 347,
        "title": "前 K 个高频元素",
        "slug": "top-k-frequent-elements",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(u) 空间；u 为不同数字数",
        "code": "class Solution:\n    def topKFrequent(self, nums, k):\n        from collections import Counter, defaultdict\n\n        # 先用 Counter 得到次数，再把各个数字放到对应次数的桶。\n        buckets = defaultdict(list)\n        for value, count in Counter(nums).items():\n            buckets[count].append(value)\n\n        answer = []\n        # 次数不超过数组长度，所以从 len(nums) 开始，按频次从大到小取。\n        for count in range(len(nums), 0, -1):\n            answer.extend(buckets.get(count, ()))\n            # 已有至少 k 个不同数字就返回前 k 项。\n            if len(answer) >= k:\n                return answer[:k]",
        "plain": "返回出现频率最高的 k 个值，顺序不限。",
        "example": {
          "input": "nums = [4, 7, 4, 4, 7, 9]；k = 2",
          "output": "[4, 7]，顺序不限",
          "explanation": "4 出现三次，7 两次，9 一次。要交最常见的两个不同数值，不是挑最大的两个数。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0347.top-k-frequent-elements.html",
        "variants": [
          {
            "title": "频次表 + 容量为 k 的小顶堆",
            "cost": "O(n + u log(k+1)) 时间，O(u) 空间；u 为不同值个数",
            "code": "class Solution:\n    def topKFrequent(self, nums, k):\n        from collections import Counter\n        from heapq import heappop, heappush\n\n        heap = []\n        for value, count in Counter(nums).items():\n            # 统计频次，用 (次数, 数字) 入堆；超过 k 个时淘汰频次最小的。\n            heappush(heap, (count, value))\n            if len(heap) > k:\n                heappop(heap)\n        # 最终保留下来的恰好是频次最高的 k 个，取出数字即可。\n        return [value for _, value in heap]",
            "walkthrough": [
              {
                "line": 9,
                "text": "统计频次，用 (次数, 数字) 入堆；超过 k 个时淘汰频次最小的。"
              },
              {
                "line": 13,
                "text": "最终保留下来的恰好是频次最高的 k 个，取出数字即可。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 6,
            "text": "先用 Counter 得到次数，再把各个数字放到对应次数的桶。"
          },
          {
            "line": 12,
            "text": "次数不超过数组长度，所以从 len(nums) 开始，按频次从大到小取。"
          },
          {
            "line": 15,
            "text": "已有至少 k 个不同数字就返回前 k 项。"
          }
        ]
      },
      {
        "id": 295,
        "title": "数据流的中位数",
        "slug": "find-median-from-data-stream",
        "level": "HARD",
        "cost": "插入 O(log n)，查询 O(1)，空间 O(n)",
        "code": "from heapq import heappush, heappop\n\nclass MedianFinder:\n    def __init__(self):\n        # low 放较小的一半并用负数模拟大顶堆，high 放较大的一半。\n        self.low, self.high = [], []\n\n    def addNum(self, num):\n        # 新值先入 low，再把 low 的最大值移到 high，确保两边顺序正确。\n        heappush(self.low, -num)\n        heappush(self.high, -heappop(self.low))\n        # 如果 high 更长，把它的最小值移回 low，保证 low 与 high\n        # 等长或多一项。\n        if len(self.high) > len(self.low):\n            heappush(self.low, -heappop(self.high))\n\n    # 奇数个就取 low 中最大值，偶数个就平均 low 最大值与 high 最小值。\n    def findMedian(self):\n        if len(self.low) > len(self.high):\n            return -self.low[0]\n        return (self.high[0] - self.low[0]) / 2",
        "plain": "实现一个结构，连续接收整数，并支持查询目前所有数的中位数。",
        "example": {
          "input": "addNum(9)，addNum(2)，findMedian()，addNum(4)，findMedian()",
          "output": "两次查询是 5.5、4",
          "explanation": "只有 2 和 9 时，取两者的平均；再加入 4，排成 2、4、9，直接取正中间的 4。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0295.find-median-from-data-stream.html",
        "walkthrough": [
          {
            "line": 6,
            "text": "low 放较小的一半并用负数模拟大顶堆，high 放较大的一半。"
          },
          {
            "line": 10,
            "text": "新值先入 low，再把 low 的最大值移到 high，确保两边顺序正确。"
          },
          {
            "line": 14,
            "text": "如果 high 更长，把它的最小值移回 low，保证 low 与 high 等长或多一项。"
          },
          {
            "line": 18,
            "text": "奇数个就取 low 中最大值，偶数个就平均 low 最大值与 high 最小值。"
          }
        ]
      }
    ]
  },
  {
    "name": "贪心算法",
    "questions": [
      {
        "id": 121,
        "title": "买卖股票的最佳时机",
        "slug": "best-time-to-buy-and-sell-stock",
        "level": "EASY",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def maxProfit(self, prices):\n        # low 是目前见过的最低买价，best 从零开始，允许不交易。\n        low, best = float('inf'), 0\n        for price in prices:\n            # 每天先更新最低价，再算今天卖的利润 price - low。\n            low = min(low, price)\n            best = max(best, price-low)\n        # 把每天可能的利润与 best 比较，扫描结束后返回最大收益。\n        return best",
        "plain": "最多买卖一次股票，必须先买后卖，求最大利润。",
        "example": {
          "input": "prices = [9, 4, 6, 3, 8]",
          "output": "5",
          "explanation": "在价格为 3 的那天买，之后在 8 卖，赚 5。最前面的 9 再高，也不能先卖后买。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0121.best-time-to-buy-and-sell-stock.html",
        "variants": [
          {
            "title": "动态规划：持有 / 未持有",
            "cost": "O(n) 时间，O(1) 空间",
            "code": "class Solution:\n    def maxProfit(self, prices):\n        # 第一天持仓收益为负买价，空仓收益为 0。\n        holding, cash = -prices[0], 0\n        for price in prices:\n            # 当天空仓可以沿用昨日收益，也可以卖出；当天持仓可以沿用昨天状态，也可以用当天价格买。\n            cash = max(cash, holding + price)\n            holding = max(holding, -price)\n        # 题目只允许一次交易，买入候选一直是 -price；最终要看空仓收益。\n        return cash",
            "walkthrough": [
              {
                "line": 4,
                "text": "第一天持仓收益为负买价，空仓收益为 0。"
              },
              {
                "line": 7,
                "text": "当天空仓可以沿用昨日收益，也可以卖出；当天持仓可以沿用昨天状态，也可以用当天价格买。"
              },
              {
                "line": 10,
                "text": "题目只允许一次交易，买入候选一直是 -price；最终要看空仓收益。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "low 是目前见过的最低买价，best 从零开始，允许不交易。"
          },
          {
            "line": 7,
            "text": "每天先更新最低价，再算今天卖的利润 price - low。"
          },
          {
            "line": 10,
            "text": "把每天可能的利润与 best 比较，扫描结束后返回最大收益。"
          }
        ]
      },
      {
        "id": 55,
        "title": "跳跃游戏",
        "slug": "jump-game",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def canJump(self, nums):\n        # far 表示到目前为止能到的最远下标。\n        far = 0\n        for i, x in enumerate(nums):\n            # 若 i 超过 far，当前位置不可达，后面的范围也不能靠这里扩展，直接返回\n            # False。\n            if i > far:\n                return False\n            # 对已到达的位置，用 i + x 尝试更新最远范围；覆盖最后一格就成功。\n            far = max(far, i+x)\n            if far >= len(nums)-1:\n                return True\n        return True",
        "plain": "每个位置的值是可向前跳的最大步数，判断能否从首位到末位。",
        "example": {
          "input": "nums = [2, 1, 0, 3, 1]",
          "output": "False",
          "explanation": "从首格最多到下标 2；从下标 1 也最多到下标 2，而那里不能再跳，所以碰不到最后一格。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0055.jump-game.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "far 表示到目前为止能到的最远下标。"
          },
          {
            "line": 8,
            "text": "若 i 超过 far，当前位置不可达，后面的范围也不能靠这里扩展，直接返回 False。"
          },
          {
            "line": 11,
            "text": "对已到达的位置，用 i + x 尝试更新最远范围；覆盖最后一格就成功。"
          }
        ]
      },
      {
        "id": 45,
        "title": "跳跃游戏 II",
        "slug": "jump-game-ii",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def jump(self, nums):\n        # steps 是已计跳数，end 是这些步数能覆盖的边界，far\n        # 是再跳一步可能覆盖到的最远处。\n        steps = end = far = 0\n        for i in range(len(nums)-1):\n            # 扫描当前覆盖范围内能起跳的下标，用 i + nums[i] 更新下一段的最远位置。\n            far = max(far, i+nums[i])\n            # 走到本段边界才加一步并更新边界；最后一格不用再起跳。\n            if i == end:\n                steps += 1\n                end = far\n        return steps",
        "plain": "每个位置给出最大跳距，已知末位可达，求从首位到末位的最少跳数。",
        "example": {
          "input": "nums = [2, 4, 1, 1, 2, 1]",
          "output": "2",
          "explanation": "可以先从下标 0 跳到 1，再跳到 5。虽然第一步最多能跳两格，也可以只跳一格；一次跳不到终点。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0045.jump-game-ii.html",
        "variants": [
          {
            "title": "动态规划：更新所有可落地的位置",
            "cost": "O(n²) 时间上界，O(n) 空间",
            "code": "class Solution:\n    def jump(self, nums):\n        # steps[i] 记到 i 最少要跳几次，起点为零，其他先填一个大数。\n        steps = [len(nums)] * len(nums)\n        steps[0] = 0\n        for i, reach in enumerate(nums):\n            stop = min(len(nums), i + reach + 1)\n            # 每个 i 都尝试更新它能落到的位置，用 steps[i] + 1\n            # 与旧答案取小；最后取末格。\n            for j in range(i + 1, stop):\n                steps[j] = min(steps[j], steps[i] + 1)\n        return steps[-1]",
            "walkthrough": [
              {
                "line": 4,
                "text": "steps[i] 记到 i 最少要跳几次，起点为零，其他先填一个大数。"
              },
              {
                "line": 10,
                "text": "每个 i 都尝试更新它能落到的位置，用 steps[i] + 1 与旧答案取小；最后取末格。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 5,
            "text": "steps 是已计跳数，end 是这些步数能覆盖的边界，far 是再跳一步可能覆盖到的最远处。"
          },
          {
            "line": 8,
            "text": "扫描当前覆盖范围内能起跳的下标，用 i + nums[i] 更新下一段的最远位置。"
          },
          {
            "line": 10,
            "text": "走到本段边界才加一步并更新边界；最后一格不用再起跳。"
          }
        ]
      },
      {
        "id": 763,
        "title": "划分字母区间",
        "slug": "partition-labels",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(字母种数) 空间",
        "code": "class Solution:\n    def partitionLabels(self, s):\n        # 先保存每个字符在整串里的最后出现位置。\n        last = {c:i for i,c in enumerate(s)}\n        left = right = 0\n        ans = []\n        for i, c in enumerate(s):\n            # 把读到的字母纳入当前段时，right 至少要延伸到该字母的最后一次出现。\n            right = max(right, last[c])\n            # 走到右边界说明本段所有字母都不会跑到后面；记录长度并开始新的一段。\n            if i == right:\n                ans.append(i-left+1)\n                left = i+1\n        return ans",
        "plain": "把字符串分成尽可能多的连续段，使每个字母只出现在同一段中，返回各段长度。",
        "example": {
          "input": "s = \"abacdcf\"",
          "output": "[3, 3, 1]",
          "explanation": "可切成 aba、cdc、f。比如若把第一个 a 单独切出去，两个 a 会分到不同段，这不允许。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0763.partition-labels.html",
        "variants": [
          {
            "title": "记录首尾位置并合并区间",
            "cost": "O(n + u log(u+1)) 时间，O(u) 空间；u 为字母种数",
            "code": "class Solution:\n    def partitionLabels(self, s):\n        # 为每个字母记录第一次和最后一次出现的下标。\n        bounds = {}\n        for i, char in enumerate(s):\n            first = bounds[char][0] if char in bounds else i\n            bounds[char] = (first, i)\n        merged = []\n        # 按区间起点排序并合并有重叠的段；这样同一个字符的所有位置都留在同一段。\n        for left, right in sorted(bounds.values()):\n            if merged and left <= merged[-1][1]:\n                start, end = merged[-1]\n                merged[-1] = (start, max(end, right))\n            else:\n                merged.append((left, right))\n        # 用合并后的左右端点算各段长度。\n        return [right - left + 1 for left, right in merged]",
            "walkthrough": [
              {
                "line": 4,
                "text": "为每个字母记录第一次和最后一次出现的下标。"
              },
              {
                "line": 10,
                "text": "按区间起点排序并合并有重叠的段；这样同一个字符的所有位置都留在同一段。"
              },
              {
                "line": 17,
                "text": "用合并后的左右端点算各段长度。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "先保存每个字符在整串里的最后出现位置。"
          },
          {
            "line": 9,
            "text": "把读到的字母纳入当前段时，right 至少要延伸到该字母的最后一次出现。"
          },
          {
            "line": 11,
            "text": "走到右边界说明本段所有字母都不会跑到后面；记录长度并开始新的一段。"
          }
        ]
      }
    ]
  },
  {
    "name": "动态规划",
    "questions": [
      {
        "id": 70,
        "title": "爬楼梯",
        "slug": "climbing-stairs",
        "level": "EASY",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def climbStairs(self, n):\n        # 先从踏上第 0、1 级各只有一种走法开始。\n        a, b = 1, 1\n        for _ in range(n):\n            # 每次往前推进一级：新 a 取旧 b，新 b 是旧 a、b\n            # 相加，分别对应最后走一步或两步。\n            a, b = b, a+b\n        # 推进 n 次后，a 刚好是到第 n 级的走法数。\n        return a",
        "plain": "每次可上一级或两级台阶，求到达第 n 级的不同走法数。",
        "example": {
          "input": "n = 4",
          "output": "5",
          "explanation": "按每一步走几级列出来：1+1+1+1、1+1+2、1+2+1、2+1+1、2+2。顺序不同算不同走法。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0070.climbing-stairs.html",
        "variants": [
          {
            "title": "完整动态规划表",
            "cost": "O(n) 时间，O(n) 空间",
            "code": "class Solution:\n    def climbStairs(self, n):\n        # ways 存每层的走法，从地面到 0 级和 1 级各有一种。\n        ways = [1] * (n + 1)\n        for i in range(2, n + 1):\n            # 到第 i 级只有从 i - 1 跨一步或从 i - 2 跨两步，两种走法数相加。\n            ways[i] = ways[i - 1] + ways[i - 2]\n        return ways[n]",
            "walkthrough": [
              {
                "line": 4,
                "text": "ways 存每层的走法，从地面到 0 级和 1 级各有一种。"
              },
              {
                "line": 7,
                "text": "到第 i 级只有从 i - 1 跨一步或从 i - 2 跨两步，两种走法数相加。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "先从踏上第 0、1 级各只有一种走法开始。"
          },
          {
            "line": 8,
            "text": "每次往前推进一级：新 a 取旧 b，新 b 是旧 a、b 相加，分别对应最后走一步或两步。"
          },
          {
            "line": 10,
            "text": "推进 n 次后，a 刚好是到第 n 级的走法数。"
          }
        ]
      },
      {
        "id": 118,
        "title": "杨辉三角",
        "slug": "pascals-triangle",
        "level": "EASY",
        "cost": "O(n²) 时间和结果空间，O(1) 额外空间",
        "code": "class Solution:\n    def generate(self, numRows):\n        # ans 保存之前生成的所有行；第 i 行先放 i + 1 个 1。\n        ans = []\n        for i in range(numRows):\n            row = [1] * (i+1)\n            for j in range(1, i):\n                # 从第二格到倒数第二格，取上一行紧邻的两格相加；保留两端的 1。\n                row[j] = ans[-1][j-1] + ans[-1][j]\n            # 存好当前完整行再生成下一行，返回整个三角形。\n            ans.append(row)\n        return ans",
        "plain": "生成杨辉三角的前 numRows 行。",
        "example": {
          "input": "numRows = 5",
          "output": "[[1], [1,1], [1,2,1], [1,3,3,1], [1,4,6,4,1]]",
          "explanation": "每行两端填 1，中间由上一行挨着的两个数字相加。最后一行正中的 6 就来自 3+3。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0118.pascals-triangle.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "ans 保存之前生成的所有行；第 i 行先放 i + 1 个 1。"
          },
          {
            "line": 9,
            "text": "从第二格到倒数第二格，取上一行紧邻的两格相加；保留两端的 1。"
          },
          {
            "line": 11,
            "text": "存好当前完整行再生成下一行，返回整个三角形。"
          }
        ]
      },
      {
        "id": 198,
        "title": "打家劫舍",
        "slug": "house-robber",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def rob(self, nums):\n        # best 是处理到上一间房的最大收益，prev 是处理到再前一间的最大收益。\n        prev, best = 0, 0\n        for x in nums:\n            # 跳过这间就保留旧 best；抢这间就用 prev + x。这两种取大，同时保存旧\n            # best 给下一轮。\n            prev, best = best, max(best, prev+x)\n        # 扫完整条街后，best 就是总收益上限。\n        return best",
        "plain": "从一排房屋选出若干互不相邻的房屋，最大化所选金额。",
        "example": {
          "input": "nums = [4, 1, 7, 2, 5]",
          "output": "16",
          "explanation": "选下标 0、2、4 的三间，拿到 4+7+5。它们彼此不挨着，不能再把紧邻的房子也算上。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0198.house-robber.html",
        "variants": [
          {
            "title": "动态规划表：记录每个前缀的答案",
            "cost": "O(n) 时间，O(n) 空间",
            "code": "class Solution:\n    def rob(self, nums):\n        # best[i] 存处理前 i 间房的最大收益。\n        best = [0] * (len(nums) + 1)\n        for i, money in enumerate(nums, 1):\n            # 抢当前房子就加到前 i - 2 间的收益；不抢则沿用前 i - 1 间的收益。\n            earlier = best[i - 2] if i >= 2 else 0\n            best[i] = max(best[i - 1], earlier + money)\n        return best[-1]",
            "walkthrough": [
              {
                "line": 4,
                "text": "best[i] 存处理前 i 间房的最大收益。"
              },
              {
                "line": 7,
                "text": "抢当前房子就加到前 i - 2 间的收益；不抢则沿用前 i - 1 间的收益。"
              }
            ]
          },
          {
            "title": "两种状态：这间抢或不抢",
            "cost": "O(n) 时间，O(1) 空间",
            "code": "class Solution:\n    def rob(self, nums):\n        # skip、take 分别记录当前房子不抢与抢的最优收益。\n        skip = take = 0\n        for money in nums:\n            # 不抢时可从旧状态择优；抢时只能从旧 skip 转过来。扫完后两者取最大。\n            skip, take = max(skip, take), skip + money\n        return max(skip, take)",
            "walkthrough": [
              {
                "line": 4,
                "text": "skip、take 分别记录当前房子不抢与抢的最优收益。"
              },
              {
                "line": 7,
                "text": "不抢时可从旧状态择优；抢时只能从旧 skip 转过来。扫完后两者取最大。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "best 是处理到上一间房的最大收益，prev 是处理到再前一间的最大收益。"
          },
          {
            "line": 8,
            "text": "跳过这间就保留旧 best；抢这间就用 prev + x。这两种取大，同时保存旧 best 给下一轮。"
          },
          {
            "line": 10,
            "text": "扫完整条街后，best 就是总收益上限。"
          }
        ]
      },
      {
        "id": 279,
        "title": "完全平方数",
        "slug": "perfect-squares",
        "level": "MEDIUM",
        "cost": "O(n√n) 时间，O(n) 空间",
        "code": "class Solution:\n    def numSquares(self, n):\n        from math import isqrt\n\n        # dp[total] 是凑出 total 最少用几个平方数；dp[0]\n        # 为零，其他先填最坏情况 n。\n        dp = [0] + [n] * n\n        for base in range(1, isqrt(n) + 1):\n            # 枚举不超过 n 的平方数；每确定一个 square，就从小金额向大金额更新。\n            square = base * base\n            for total in range(square, n + 1):\n                # 比较原答案与凑出 total - square 后再用一份 square\n                dp[total] = min(dp[total], dp[total - square] + 1)\n        return dp[n]",
        "plain": "把正整数 n 表示为若干完全平方数之和，求最少项数。",
        "example": {
          "input": "n = 18",
          "output": "2",
          "explanation": "18 不是平方数，所以一个不够；9+9 正好凑出 18。要数项数，重复出现的 9 分别算一项。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0279.perfect-squares.html",
        "variants": [
          {
            "title": "先遍历金额，再枚举最后一个平方数",
            "cost": "O(n√n) 时间，O(n) 空间",
            "code": "class Solution:\n    def numSquares(self, n):\n        from math import isqrt\n        dp = [0] + [n] * n\n        # 从小到大处理金额，确保用到的更小金额已经算好。\n        for total in range(1, n + 1):\n            # 枚举可以作为最后一项的每个平方数，用之前的最少次数加一更新本格。\n            for base in range(1, isqrt(total) + 1):\n                dp[total] = min(dp[total], 1 + dp[total - base * base])\n        return dp[n]",
            "walkthrough": [
              {
                "line": 6,
                "text": "从小到大处理金额，确保用到的更小金额已经算好。"
              },
              {
                "line": 8,
                "text": "枚举可以作为最后一项的每个平方数，用之前的最少次数加一更新本格。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 7,
            "text": "dp[total] 是凑出 total 最少用几个平方数；dp[0] 为零，其他先填最坏情况 n。"
          },
          {
            "line": 10,
            "text": "枚举不超过 n 的平方数；每确定一个 square，就从小金额向大金额更新。"
          },
          {
            "line": 13,
            "text": "比较原答案与凑出 total - square 后再用一份 square；顺序保证同一个平方数可以重复用。"
          }
        ]
      },
      {
        "id": 322,
        "title": "零钱兑换",
        "slug": "coin-change",
        "level": "MEDIUM",
        "cost": "O(A·C) 时间，O(A) 空间；A 为金额，C 为面额数",
        "code": "class Solution:\n    def coinChange(self, coins, amount):\n        # 用 amount + 1 表示暂时凑不出来；凑成 0 不需要硬币。\n        bad = amount+1\n        dp = [0] + [bad] * amount\n        for coin in coins:\n            # 逐个处理面额 coin，金额 x 从 coin 开始递增，因此同面额可以多用几次。\n            for x in range(coin, amount+1):\n                # 在旧答案和凑成 x - coin 后加一枚之间取最少；最后仍为 bad 就返回 -1。\n                dp[x] = min(dp[x], dp[x-coin]+1)\n        return dp[amount] if dp[amount] != bad else -1",
        "plain": "给定若干可无限使用的硬币面额，求凑出金额的最少枚数；不可达返回 −1。",
        "example": {
          "input": "coins = [1, 4, 6]；amount = 8",
          "output": "2",
          "explanation": "两个 4 就够。要是先拿最大的 6，剩下得用两个 1，会多拿一枚。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0322.coin-change.html",
        "variants": [
          {
            "title": "先遍历金额，再枚举最后一枚硬币",
            "cost": "O(A·C) 时间，O(A) 空间",
            "code": "class Solution:\n    def coinChange(self, coins, amount):\n        impossible = amount + 1\n        # 用大于可能答案的数表示金额暂不可达，金额 0 先填零。\n        fewest = [0] + [impossible] * amount\n        # 从小金额向大金额处理；枚举可用硬币，把更小金额的答案加一并取最少。\n        for total in range(1, amount + 1):\n            for coin in coins:\n                if coin <= total:\n                    fewest[total] = min(fewest[total], fewest[total - coin] + 1)\n        return -1 if fewest[amount] == impossible else fewest[amount]",
            "walkthrough": [
              {
                "line": 5,
                "text": "用大于可能答案的数表示金额暂不可达，金额 0 先填零。"
              },
              {
                "line": 7,
                "text": "从小金额向大金额处理；枚举可用硬币，把更小金额的答案加一并取最少。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "用 amount + 1 表示暂时凑不出来；凑成 0 不需要硬币。"
          },
          {
            "line": 8,
            "text": "逐个处理面额 coin，金额 x 从 coin 开始递增，因此同面额可以多用几次。"
          },
          {
            "line": 10,
            "text": "在旧答案和凑成 x - coin 后加一枚之间取最少；最后仍为 bad 就返回 -1。"
          }
        ]
      },
      {
        "id": 139,
        "title": "单词拆分",
        "slug": "word-break",
        "level": "MEDIUM",
        "cost": "最坏 O(nL² + D) 时间，O(n + D) 空间；L 为最长词长，D 为词典总字符数，切片和哈希也计入",
        "code": "class Solution:\n    def wordBreak(self, s, wordDict):\n        # 先把词典做成集合，并记录最长单词的长度 limit。\n        words = set(wordDict)\n        limit = max(map(len, words), default=0)\n        # possible[end] 表示前 end 个字符能切完整；空前缀先设为 True。\n        possible = [True] + [False] * len(s)\n        for end in range(1, len(s) + 1):\n            # 枚举最后一词的起点，不必早于 end - limit\n            for start in range(max(0, end - limit), end):\n                if possible[start] and s[start:end] in words:\n                    possible[end] = True\n                    break\n        # 从短前缀一路判到整串；返回最后一格。\n        return possible[-1]",
        "plain": "判断字符串能否切成若干词典里的单词；词典中的词可以重复使用。",
        "example": {
          "input": "s = \"bluebluebird\"；wordDict = [\"blue\", \"bird\"]",
          "output": "True",
          "explanation": "从左到右切成 blue、blue、bird，一个词可以用两次，但中间不能跳过任何字母。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0139.word-break.html",
        "variants": [
          {
            "title": "从可达位置向后匹配单词",
            "code": "class Solution:\n    def wordBreak(self, s, wordDict):\n        # ok[i] 表示 s[:i] 能拆开；空串先视为可达。\n        ok = [True] + [False] * len(s)\n        for i in range(len(s)):\n            # 只从已能切到的位置出发，遍历词典找此处匹配的单词，把对应新终点标为 True。\n            if ok[i]:\n                for word in wordDict:\n                    if s.startswith(word, i):\n                        ok[i+len(word)] = True\n        return ok[-1]",
            "cost": "O(n·词典总字符数) 时间，O(n) 空间",
            "walkthrough": [
              {
                "line": 4,
                "text": "ok[i] 表示 s[:i] 能拆开；空串先视为可达。"
              },
              {
                "line": 7,
                "text": "只从已能切到的位置出发，遍历词典找此处匹配的单词，把对应新终点标为 True。"
              }
            ]
          },
          {
            "title": "回溯 + 记忆化",
            "cost": "最坏 O(n·D) 时间，O(n) 额外空间；D 为词典总字符数",
            "code": "class Solution:\n    def wordBreak(self, s, wordDict):\n        from functools import cache\n\n        # 缓存从每个位置出发能否完成切分，避免同一后缀算多次。\n        @cache\n        def can(start):\n            # 走到字符串末尾时已经切完。\n            if start == len(s):\n                return True\n            for word in wordDict:\n                # 尝试所有匹配开头的单词；任意一个后续位置能切完就成功。\n                if s.startswith(word, start) and can(start + len(word)):\n                    return True\n            return False\n\n        return can(0)",
            "walkthrough": [
              {
                "line": 6,
                "text": "缓存从每个位置出发能否完成切分，避免同一后缀算多次。"
              },
              {
                "line": 9,
                "text": "走到字符串末尾时已经切完。"
              },
              {
                "line": 13,
                "text": "尝试所有匹配开头的单词；任意一个后续位置能切完就成功。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "先把词典做成集合，并记录最长单词的长度 limit。"
          },
          {
            "line": 7,
            "text": "possible[end] 表示前 end 个字符能切完整；空前缀先设为 True。"
          },
          {
            "line": 10,
            "text": "枚举最后一词的起点，不必早于 end - limit。前一段能切完且 s[start:end] 是单词，就把本格设为 True。"
          },
          {
            "line": 15,
            "text": "从短前缀一路判到整串；返回最后一格。"
          }
        ]
      },
      {
        "id": 300,
        "title": "最长递增子序列",
        "slug": "longest-increasing-subsequence",
        "level": "MEDIUM",
        "cost": "O(n²) 时间，O(n) 空间",
        "code": "class Solution:\n    def lengthOfLIS(self, nums):\n        # ending[i] 记录必须以 nums[i]\n        # 结束的最长递增子序列长度，每个数自己先算 1。\n        ending = [1] * len(nums)\n        for i, value in enumerate(nums):\n            for j in range(i):\n                # 枚举 i 前面的 j；只有值严格更小才能接上当前数。\n                if nums[j] < value:\n                    ending[i] = max(ending[i], ending[j] + 1)\n        # 每个可接的位置都用 ending[j] + 1 更新\n        # ending[i]，最后取所有结尾中的最大值。\n        return max(ending, default=0)",
        "plain": "求严格递增子序列的最长长度，不要求元素相邻。",
        "example": {
          "input": "nums = [5, 2, 2, 6, 3, 8]",
          "output": "3",
          "explanation": "可选下标 1、4、5 的 2、3、8。允许跳过元素，但两个相等的 2 不能都拿来当作严格递增的一部分。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0300.longest-increasing-subsequence.html",
        "variants": [
          {
            "title": "贪心 + 二分：维护各长度的最小尾值",
            "code": "class Solution:\n    def lengthOfLIS(self, nums):\n        from bisect import bisect_left\n        # tails[i] 存所有长度为 i + 1 的递增序列里，最小的末尾值。\n        tails = []\n        for x in nums:\n            # 找第一个不小于当前 x 的尾值，存在就换成 x，为未来接续留下更多机会。\n            i = bisect_left(tails, x)\n            # 找不到时说明 x 能接到当前最长序列后面；添加一项，最后用列表长度作答。\n            if i == len(tails):\n                tails.append(x)\n            else:\n                tails[i] = x\n        return len(tails)",
            "cost": "O(n log n) 时间，O(n) 空间",
            "walkthrough": [
              {
                "line": 5,
                "text": "tails[i] 存所有长度为 i + 1 的递增序列里，最小的末尾值。"
              },
              {
                "line": 8,
                "text": "找第一个不小于当前 x 的尾值，存在就换成 x，为未来接续留下更多机会。"
              },
              {
                "line": 10,
                "text": "找不到时说明 x 能接到当前最长序列后面；添加一项，最后用列表长度作答。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 5,
            "text": "ending[i] 记录必须以 nums[i] 结束的最长递增子序列长度，每个数自己先算 1。"
          },
          {
            "line": 9,
            "text": "枚举 i 前面的 j；只有值严格更小才能接上当前数。"
          },
          {
            "line": 13,
            "text": "每个可接的位置都用 ending[j] + 1 更新 ending[i]，最后取所有结尾中的最大值。"
          }
        ]
      },
      {
        "id": 152,
        "title": "乘积最大子数组",
        "slug": "maximum-product-subarray",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def maxProduct(self, nums):\n        # 用首元素初始化当前最小、当前最大和全局最大乘积。\n        low = high = best = nums[0]\n        for i in range(1, len(nums)):\n            x = nums[i]\n            # 对每个 x 同时算旧最小值和旧最大值乘 x，因为负数会把两者的大小翻转。\n            a, b = low*x, high*x\n            # 再把只取 x 的情况一起比较，得到新的 low、high；沿途用 high 更新\n            # best。\n            low, high = min(x,a,b), max(x,a,b)\n            best = max(best, high)\n        return best",
        "plain": "求非空连续子数组的最大乘积。",
        "example": {
          "input": "nums = [-3, 2, -4, 0, 5]",
          "output": "24",
          "explanation": "连续取 [-3,2,-4]，两个负数抵消，乘积是 24。不能跨过零把最后的 5 也拼进所选片段。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0152.maximum-product-subarray.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "用首元素初始化当前最小、当前最大和全局最大乘积。"
          },
          {
            "line": 8,
            "text": "对每个 x 同时算旧最小值和旧最大值乘 x，因为负数会把两者的大小翻转。"
          },
          {
            "line": 11,
            "text": "再把只取 x 的情况一起比较，得到新的 low、high；沿途用 high 更新 best。"
          }
        ]
      },
      {
        "id": 416,
        "title": "分割等和子集",
        "slug": "partition-equal-subset-sum",
        "level": "MEDIUM",
        "cost": "O(nS) 时间，O(S) 空间；S 为总和的一半",
        "code": "class Solution:\n    def canPartition(self, nums):\n        total = sum(nums)\n        # 总和是奇数就不可能平分；否则只要能选出和等于一半的子集。\n        if total % 2:\n            return False\n        target = total//2\n        # dp[j] 表示能否凑出 j，只有零能用空集凑出。\n        dp = [True] + [False] * target\n        for x in nums:\n            # 对每个数 x 从大到小更新；这样读到 dp[j - x] 时仍是没使用本轮 x\n            # 的状态。\n            for j in range(target, x-1, -1):\n                dp[j] = dp[j] or dp[j-x]\n            # 一旦一半的目标可以凑出就提前返回 True；否则循环后返回目标格的状态。\n            if dp[target]:\n                return True\n        return dp[target]",
        "plain": "判断正整数数组能否分成两个元素和相等的子集。",
        "example": {
          "input": "nums = [2, 3, 4, 5]",
          "output": "True",
          "explanation": "总和 14，要分成两组各 7；可以把 2 和 5 放一组，3 和 4 放另一组。每个元素只分配一次。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0416.partition-equal-subset-sum.html",
        "variants": [
          {
            "title": "数值背包：容量内最多装多少",
            "cost": "O(nS) 时间，O(S) 空间；S 为总和的一半",
            "code": "class Solution:\n    def canPartition(self, nums):\n        total = sum(nums)\n        if total % 2:\n            return False\n        half = total // 2\n        # best[capacity] 记录不超过容量时所能装入的最大数字和。\n        best = [0] * (half + 1)\n        for x in nums:\n            # 每个 x 从大到小更新，比较不选和选 x 两种情况；最后检查装入的和是否刚好等于一半。\n            for capacity in range(half, x - 1, -1):\n                best[capacity] = max(best[capacity], x + best[capacity - x])\n        return best[-1] == half",
            "walkthrough": [
              {
                "line": 8,
                "text": "best[capacity] 记录不超过容量时所能装入的最大数字和。"
              },
              {
                "line": 11,
                "text": "每个 x 从大到小更新，比较不选和选 x 两种情况；最后检查装入的和是否刚好等于一半。"
              }
            ]
          },
          {
            "title": "二维布尔背包：逐行记录选或不选",
            "cost": "O(nS) 时间，O(nS) 空间；S 为总和的一半",
            "code": "class Solution:\n    def canPartition(self, nums):\n        total = sum(nums)\n        if total % 2:\n            return False\n        half = total // 2\n        # 第 i 行记录只看前 i 个数，各种目标和能不能凑到；每一行的 0 列都可用空集凑到。\n        table = [[True] + [False] * half for _ in range(len(nums) + 1)]\n        for i, x in enumerate(nums, 1):\n            for s in range(1, half + 1):\n                # 从前一行检查两种可能：不选 x 凑 s，或选 x 后还有 s - x 已经能凑到。\n                table[i][s] = table[i - 1][s] or (s >= x and table[i - 1][s - x])\n        return table[-1][-1]",
            "walkthrough": [
              {
                "line": 8,
                "text": "第 i 行记录只看前 i 个数，各种目标和能不能凑到；每一行的 0 列都可用空集凑到。"
              },
              {
                "line": 12,
                "text": "从前一行检查两种可能：不选 x 凑 s，或选 x 后还有 s - x 已经能凑到。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 5,
            "text": "总和是奇数就不可能平分；否则只要能选出和等于一半的子集。"
          },
          {
            "line": 9,
            "text": "dp[j] 表示能否凑出 j，只有零能用空集凑出。"
          },
          {
            "line": 13,
            "text": "对每个数 x 从大到小更新；这样读到 dp[j - x] 时仍是没使用本轮 x 的状态。"
          },
          {
            "line": 16,
            "text": "一旦一半的目标可以凑出就提前返回 True；否则循环后返回目标格的状态。"
          }
        ]
      },
      {
        "id": 32,
        "title": "最长有效括号",
        "slug": "longest-valid-parentheses",
        "level": "HARD",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def longestValidParentheses(self, s):\n        # 栈底先放 -1，代表当前有效段之前的位置。\n        stack = [-1]\n        longest = 0\n        for i, char in enumerate(s):\n            # 左括号存下标；遇到右括号时弹出一次，尝试配对。\n            if char == '(':\n                stack.append(i)\n                continue\n\n            stack.pop()\n            # 配对后栈不空，i\n            # 减剩下的栈顶就是有效长度；栈空说明这个右括号配不上，把它记作新的断点。\n            if stack:\n                longest = max(longest, i - stack[-1])\n            else:\n                stack.append(i)\n        return longest",
        "plain": "求仅含圆括号的字符串中最长合法连续片段的长度。",
        "example": {
          "input": "s = \"())(())(\"",
          "output": "4",
          "explanation": "下标 3 到 6 的 (()) 是合法的连续四个字符。前面的 () 与它隔着多余的右括号，不能拼起来。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0032.longest-valid-parentheses.html",
        "variants": [
          {
            "title": "动态规划：记录以当前位置结尾的长度",
            "cost": "O(n) 时间，O(n) 空间",
            "code": "class Solution:\n    def longestValidParentheses(self, s):\n        # dp[i] 保存恰好在 i 结尾的最长合法括号段。\n        dp = [0] * len(s)\n        for i in range(1, len(s)):\n            # 跳过前一个位置结尾的合法段，检查再左边的字符能否和当前右括号配对。\n            left = i - dp[i - 1] - 1\n            if s[i] == ')' and left >= 0 and s[left] == '(':\n                dp[i] = 2 + dp[i - 1]\n                # 能配对时加上这对括号和中间长度；左边如果还有一段紧邻的合法串，也一并加上。\n                if left:\n                    dp[i] += dp[left - 1]\n        return max(dp, default=0)",
            "walkthrough": [
              {
                "line": 4,
                "text": "dp[i] 保存恰好在 i 结尾的最长合法括号段。"
              },
              {
                "line": 7,
                "text": "跳过前一个位置结尾的合法段，检查再左边的字符能否和当前右括号配对。"
              },
              {
                "line": 11,
                "text": "能配对时加上这对括号和中间长度；左边如果还有一段紧邻的合法串，也一并加上。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "栈底先放 -1，代表当前有效段之前的位置。"
          },
          {
            "line": 8,
            "text": "左括号存下标；遇到右括号时弹出一次，尝试配对。"
          },
          {
            "line": 15,
            "text": "配对后栈不空，i 减剩下的栈顶就是有效长度；栈空说明这个右括号配不上，把它记作新的断点。"
          }
        ]
      }
    ]
  },
  {
    "name": "多维动态规划",
    "questions": [
      {
        "id": 62,
        "title": "不同路径",
        "slug": "unique-paths",
        "level": "MEDIUM",
        "cost": "组合数需处理至多 min(m,n)−1 项；整数运算开销随位数变化，不需要 DP 表",
        "code": "class Solution:\n    def uniquePaths(self, m, n):\n        from math import comb\n\n        # 固定需要 m + n - 2 步，其中向下恰好 m - 1 步。\n        steps = m + n - 2\n        down = m - 1\n        # 用 comb 选择哪些步向下，其余自动向右，每种选择都对应一条路径。\n        return comb(steps, down)",
        "plain": "在 m×n 网格中从左上走到右下，每步只向右或向下，求走法数。",
        "example": {
          "input": "m = 2；n = 4",
          "output": "4",
          "explanation": "从左上出发要走三次右和一次下。唯一一次「下」可以落在四个不同的时机，得到四条路。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0062.unique-paths.html",
        "variants": [
          {
            "title": "二维动态规划：逐格加总",
            "cost": "O(mn) 时间，O(mn) 空间",
            "code": "class Solution:\n    def uniquePaths(self, m, n):\n        # 第一行和第一列只能沿一个方向走，路径数都是 1。\n        paths = [[1] * n for _ in range(m)]\n        for r in range(1, m):\n            for c in range(1, n):\n                # 内部每格由上方和左方到达，二者相加；返回右下角。\n                paths[r][c] = paths[r - 1][c] + paths[r][c - 1]\n        return paths[-1][-1]",
            "walkthrough": [
              {
                "line": 4,
                "text": "第一行和第一列只能沿一个方向走，路径数都是 1。"
              },
              {
                "line": 8,
                "text": "内部每格由上方和左方到达，二者相加；返回右下角。"
              }
            ]
          },
          {
            "title": "滚动动态规划：只留一行",
            "cost": "O(mn) 时间，O(min(m,n)) 空间",
            "code": "class Solution:\n    def uniquePaths(self, m, n):\n        rows, cols = sorted((m, n), reverse=True)\n        # 只留一行：未更新的本格是上一行的结果。\n        paths = [1] * cols\n        for _ in range(1, rows):\n            for c in range(1, cols):\n                # 加上本轮已更新的左一格，得到当前这一格；最后一格是终点。\n                paths[c] += paths[c - 1]\n        return paths[-1]",
            "walkthrough": [
              {
                "line": 5,
                "text": "只留一行：未更新的本格是上一行的结果。"
              },
              {
                "line": 9,
                "text": "加上本轮已更新的左一格，得到当前这一格；最后一格是终点。"
              }
            ]
          },
          {
            "title": "记忆化搜索：从终点反推来路",
            "cost": "O(mn) 时间，O(mn) 空间",
            "code": "class Solution:\n    def uniquePaths(self, m, n):\n        from functools import cache\n\n        # 记住每个坐标的结果，避免反复搜索相同格子。\n        @cache\n        def ways(r, c):\n            # 到边缘只有一种走法；其他位置递归问上方和左方，从终点倒推。\n            if r == 0 or c == 0:\n                return 1\n            return ways(r - 1, c) + ways(r, c - 1)\n\n        return ways(m - 1, n - 1)",
            "walkthrough": [
              {
                "line": 6,
                "text": "记住每个坐标的结果，避免反复搜索相同格子。"
              },
              {
                "line": 9,
                "text": "到边缘只有一种走法；其他位置递归问上方和左方，从终点倒推。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 6,
            "text": "固定需要 m + n - 2 步，其中向下恰好 m - 1 步。"
          },
          {
            "line": 9,
            "text": "用 comb 选择哪些步向下，其余自动向右，每种选择都对应一条路径。"
          }
        ]
      },
      {
        "id": 64,
        "title": "最小路径和",
        "slug": "minimum-path-sum",
        "level": "MEDIUM",
        "cost": "O(mn) 时间，O(1) 额外空间",
        "code": "class Solution:\n    def minPathSum(self, grid):\n        rows, cols = len(grid), len(grid[0])\n        # 先填首行：每格只能从左边来，把左边累计和加上去。\n        for col in range(1, cols):\n            grid[0][col] += grid[0][col - 1]\n        # 再填首列：每格只能从上面来。左上角保持原值。\n        for row in range(1, rows):\n            grid[row][0] += grid[row - 1][0]\n        for row in range(1, rows):\n            for col in range(1, cols):\n                # 内部格选上方和左方累计和的较小值，再加自己的代价；右下角就是答案。\n                grid[row][col] += min(grid[row - 1][col], grid[row][col - 1])\n        return grid[-1][-1]",
        "plain": "每步只能向右或向下，求从网格左上到右下的最小格子值之和。",
        "example": {
          "input": "grid = [[2,9,1], [1,2,3]]",
          "output": "8",
          "explanation": "走下、右、右，经过的格子依次为 2、1、2、3。起点和终点的数也要加进去。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0064.minimum-path-sum.html",
        "variants": [
          {
            "title": "滚动数组：保留原网格",
            "cost": "O(mn) 时间，O(n) 空间",
            "code": "class Solution:\n    def minPathSum(self, grid):\n        # 额外数组保存上一行的答案；最左侧守卫格初始化为无穷。\n        costs = [float('inf')] * (len(grid[0]) + 1)\n        costs[1] = 0\n        for row in grid:\n            for j, value in enumerate(row, 1):\n                # 用更新前的 costs[j]（上方）与已更新的 costs[j -\n                # 1]（左方）取小，再加当前格。\n                costs[j] = value + min(costs[j], costs[j - 1])\n        return costs[-1]",
            "walkthrough": [
              {
                "line": 4,
                "text": "额外数组保存上一行的答案；最左侧守卫格初始化为无穷。"
              },
              {
                "line": 10,
                "text": "用更新前的 costs[j]（上方）与已更新的 costs[j - 1]（左方）取小，再加当前格。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 5,
            "text": "先填首行：每格只能从左边来，把左边累计和加上去。"
          },
          {
            "line": 8,
            "text": "再填首列：每格只能从上面来。左上角保持原值。"
          },
          {
            "line": 13,
            "text": "内部格选上方和左方累计和的较小值，再加自己的代价；右下角就是答案。"
          }
        ]
      },
      {
        "id": 5,
        "title": "最长回文子串",
        "slug": "longest-palindromic-substring",
        "level": "MEDIUM",
        "cost": "O(n²) 时间，O(1) 空间，不计结果字符串",
        "code": "class Solution:\n    def longestPalindrome(self, s):\n        # bounds 从给定左右位置开始扩张，两字相同且没越界就继续。\n        def bounds(left, right):\n            while left >= 0 and right < len(s) and s[left] == s[right]:\n                left -= 1\n                right += 1\n            # 停止时指针已经越过回文边缘，取 [left + 1, right) 才是实际回文区间。\n            return left + 1, right\n\n        start = end = 0\n        for i in range(len(s)):\n            # 每个位置都分别试一个字符作中心、两个字符夹着中心；记住较长的区间并切片返回。\n            for a, b in (bounds(i, i), bounds(i, i + 1)):\n                if b - a > end - start:\n                    start, end = a, b\n        return s[start:end]",
        "plain": "返回字符串中最长的回文连续片段。",
        "example": {
          "input": "s = \"cabbaq\"",
          "output": "\"abba\"",
          "explanation": "中间 abba 正读反读一样，长度为 4；两边再各扩一格会碰到 c 和 q，所以不能更长。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0005.longest-palindromic-substring.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "bounds 从给定左右位置开始扩张，两字相同且没越界就继续。"
          },
          {
            "line": 9,
            "text": "停止时指针已经越过回文边缘，取 [left + 1, right) 才是实际回文区间。"
          },
          {
            "line": 14,
            "text": "每个位置都分别试一个字符作中心、两个字符夹着中心；记住较长的区间并切片返回。"
          }
        ]
      },
      {
        "id": 1143,
        "title": "最长公共子序列",
        "slug": "longest-common-subsequence",
        "level": "MEDIUM",
        "cost": "O(mn) 时间，O(mn) 空间",
        "code": "class Solution:\n    def longestCommonSubsequence(self, text1, text2):\n        # dp[i][j] 代表 text1 前 i 个字和 text2 前 j\n        # 个字的最长公共子序列长度\n        dp = [[0] * (len(text2) + 1) for _ in range(len(text1) + 1)]\n        for i, a in enumerate(text1, 1):\n            for j, b in enumerate(text2, 1):\n                # 两边末字符相同，就把这两个字符一起接到左上角的结果之后。\n                if a == b:\n                    dp[i][j] = 1 + dp[i - 1][j - 1]\n                # 末字符不同时，尝试丢掉任一方末字符，在上格和左格之间取大。最后返回两个完整字符串对应的\n                # 格子。\n                else:\n                    dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\n        return dp[-1][-1]",
        "plain": "求两个字符串的最长公共子序列长度，子序列可以跳过字符但保持顺序。",
        "example": {
          "input": "text1 = \"abcd\"；text2 = \"bacd\"",
          "output": "3",
          "explanation": "两个串都能按原顺序挑出 acd，也能挑出 bcd。但 a 和 b 在两边顺序相反，不能把四个字母都留下。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/1143.longest-common-subsequence.html",
        "variants": [
          {
            "title": "滚动动态规划：只维护一行",
            "code": "class Solution:\n    def longestCommonSubsequence(self, text1, text2):\n        if len(text1) < len(text2):\n            text1, text2 = text2, text1\n        # 只保留二维表的一行；第 0 列代表空前缀，始终为零。\n        dp = [0] * (len(text2)+1)\n        for a in text1:\n            diag = 0\n            for j, b in enumerate(text2, 1):\n                # 覆盖前先保存上方，diag 留着旧左上，dp[j - 1] 已经是本行左边。\n                above = dp[j]\n                dp[j] = diag+1 if a == b else max(dp[j-1], above)\n                # 用完就把旧上方交给下一列当左上；最后读右端。\n                diag = above\n        return dp[-1]",
            "cost": "O(mn) 时间，O(min(m,n)) 空间",
            "walkthrough": [
              {
                "line": 6,
                "text": "只保留二维表的一行；第 0 列代表空前缀，始终为零。"
              },
              {
                "line": 11,
                "text": "覆盖前先保存上方，diag 留着旧左上，dp[j - 1] 已经是本行左边。"
              },
              {
                "line": 14,
                "text": "用完就把旧上方交给下一列当左上；最后读右端。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 5,
            "text": "dp[i][j] 代表 text1 前 i 个字和 text2 前 j 个字的最长公共子序列长度；遇空前缀时为零。"
          },
          {
            "line": 9,
            "text": "两边末字符相同，就把这两个字符一起接到左上角的结果之后。"
          },
          {
            "line": 13,
            "text": "末字符不同时，尝试丢掉任一方末字符，在上格和左格之间取大。最后返回两个完整字符串对应的格子。"
          }
        ]
      },
      {
        "id": 72,
        "title": "编辑距离",
        "slug": "edit-distance",
        "level": "MEDIUM",
        "cost": "时间 O(mn)，空间 O(mn)；m、n 为两个词的长度。",
        "code": "class Solution:\n    def minDistance(self, word1, word2):\n        m, n = len(word1), len(word2)\n        # dp[i][j] 表示把 word1 前 i 个字符变为 word2 前 j\n        # 个字符的最少操作数。\n        dp = [[0] * (n + 1) for _ in range(m + 1)]\n        # 第一列表示删到空串，第一行表示从空串一路插入，先填好这两条边。\n        for i in range(m + 1):\n            dp[i][0] = i\n        for j in range(n + 1):\n            dp[0][j] = j\n        for i in range(1, m + 1):\n            for j in range(1, n + 1):\n                # 末字符相同就不用额外操作，照抄左上角。\n                if word1[i - 1] == word2[j - 1]:\n                    dp[i][j] = dp[i - 1][j - 1]\n                else:\n                    # 末字符不同时，左边对应插入、上边对应删除、左上对应替换；选最少的一种再加一，最后返回右\n                    # 下角。\n                    dp[i][j] = 1 + min(dp[i][j - 1], dp[i - 1][j], dp[i - 1][j - 1])\n        return dp[m][n]",
        "plain": "给你两个单词。一次可以插入一个字母、删掉一个字母，或把一个字母换成另一个。问最少做几次，才能把第一个单词变成第二个。",
        "example": {
          "input": "word1 = \"mint\"；word2 = \"milk\"",
          "output": "2",
          "explanation": "把第三个字母 n 改成 l，再把末尾 t 改成 k。等长而且有两处不同，一次操作解决不了。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0072.edit-distance.html",
        "variants": [
          {
            "title": "滚动动态规划：只维护一行",
            "code": "class Solution:\n    def minDistance(self, word1, word2):\n        if len(word1) < len(word2):\n            word1, word2 = word2, word1\n        # 第一行用 0 到 len(word2) 初始化，表示从空串插入所需的次数。\n        dp = list(range(len(word2)+1))\n        for i, a in enumerate(word1, 1):\n            # 每轮把首格更新成删到空串的次数，同时记住旧首格作左上。\n            diag, dp[0] = dp[0], i\n            for j, b in enumerate(word2, 1):\n                # 覆盖前保存上方；用 diag、above、左侧更新 dp[j]，下一格再用保存的\n                # above 作左上。\n                above = dp[j]\n                dp[j] = diag if a == b else 1 + min(diag, above, dp[j-1])\n                diag = above\n        return dp[-1]",
            "cost": "O(mn) 时间，O(min(m,n)) 空间",
            "walkthrough": [
              {
                "line": 6,
                "text": "第一行用 0 到 len(word2) 初始化，表示从空串插入所需的次数。"
              },
              {
                "line": 9,
                "text": "每轮把首格更新成删到空串的次数，同时记住旧首格作左上。"
              },
              {
                "line": 13,
                "text": "覆盖前保存上方；用 diag、above、左侧更新 dp[j]，下一格再用保存的 above 作左上。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 6,
            "text": "dp[i][j] 表示把 word1 前 i 个字符变为 word2 前 j 个字符的最少操作数。"
          },
          {
            "line": 8,
            "text": "第一列表示删到空串，第一行表示从空串一路插入，先填好这两条边。"
          },
          {
            "line": 15,
            "text": "末字符相同就不用额外操作，照抄左上角。"
          },
          {
            "line": 20,
            "text": "末字符不同时，左边对应插入、上边对应删除、左上对应替换；选最少的一种再加一，最后返回右下角。"
          }
        ]
      }
    ]
  },
  {
    "name": "技巧",
    "questions": [
      {
        "id": 136,
        "title": "只出现一次的数字",
        "slug": "single-number",
        "level": "EASY",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def singleNumber(self, nums):\n        # 从零开始记录异或结果。\n        ans = 0\n        for x in nums:\n            # 依次异或每个数字；相同的数出现两次会抵消，顺序不影响。\n            ans ^= x\n        # 全部扫过后，ans 只留下出现一次的数。\n        return ans",
        "plain": "数组中恰有一个数只出现一次，其余数字各出现两次；找出单独的数。",
        "example": {
          "input": "nums = [8, 4, 8, 9, 4]",
          "output": "9",
          "explanation": "8 和 4 都能各自配成一对；9 只有一份。要交的是这个数字，不是它的位置。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0136.single-number.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "从零开始记录异或结果。"
          },
          {
            "line": 7,
            "text": "依次异或每个数字；相同的数出现两次会抵消，顺序不影响。"
          },
          {
            "line": 9,
            "text": "全部扫过后，ans 只留下出现一次的数。"
          }
        ]
      },
      {
        "id": 169,
        "title": "多数元素",
        "slug": "majority-element",
        "level": "EASY",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def majorityElement(self, nums):\n        # candidate 是当前候选，count 是它在这一轮抵消后余下的票数。\n        candidate, count = None, 0\n        for x in nums:\n            # 没剩票就让当前 x 当新候选。\n            if count == 0:\n                candidate = x\n            # 遇到同值加一，遇到异值减一，相当于相互抵消一对；题目保证严格多数，最后返回候选。\n            count += 1 if x == candidate else -1\n        return candidate",
        "plain": "找出出现次数严格超过一半的值，题设保证存在。",
        "example": {
          "input": "nums = [6, 6, 1, 6, 2]",
          "output": "6",
          "explanation": "五个数里，6 出现三次，严格超过一半。本题保证有这样的值，不只是要挑出现次数最多的。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0169.majority-element.html",
        "variants": [
          {
            "title": "哈希计数",
            "cost": "平均 O(n) 时间，O(u) 空间；u 为不同值个数",
            "code": "class Solution:\n    def majorityElement(self, nums):\n        # 用字典按数字累加次数。\n        count = {}\n        for number in nums:\n            count[number] = count.get(number, 0) + 1\n            # 当前数字次数一旦超过半数，即可返回。\n            if count[number] > len(nums) // 2:\n                return number",
            "walkthrough": [
              {
                "line": 4,
                "text": "用字典按数字累加次数。"
              },
              {
                "line": 8,
                "text": "当前数字次数一旦超过半数，即可返回。"
              }
            ]
          },
          {
            "title": "排序后取中间值",
            "cost": "O(n log n) 时间，O(n) 空间",
            "code": "class Solution:\n    def majorityElement(self, nums):\n        # 排序后，同值连成一段；超过一半的那段必盖住中间下标，取此值即可。\n        return sorted(nums)[len(nums) // 2]",
            "walkthrough": [
              {
                "line": 4,
                "text": "排序后，同值连成一段；超过一半的那段必盖住中间下标，取此值即可。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "candidate 是当前候选，count 是它在这一轮抵消后余下的票数。"
          },
          {
            "line": 7,
            "text": "没剩票就让当前 x 当新候选。"
          },
          {
            "line": 10,
            "text": "遇到同值加一，遇到异值减一，相当于相互抵消一对；题目保证严格多数，最后返回候选。"
          }
        ]
      },
      {
        "id": 75,
        "title": "颜色分类",
        "slug": "sort-colors",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def sortColors(self, nums):\n        # l 之前摆好 0，r 之后摆好 2，i 是正在检查的位置。\n        l, i, r = 0, 0, len(nums)-1\n        while i <= r:\n            # 遇到 0 就交换到左边；交换回来的位置已经处理过，l 和 i 都前进。\n            if nums[i] == 0:\n                nums[l], nums[i] = nums[i], nums[l]\n                l += 1\n                i += 1\n            # 遇到 2 就交换到右边，但换回的新值还没检查，只缩小 r；遇到 1 直接推进 i。\n            elif nums[i] == 2:\n                nums[r], nums[i] = nums[i], nums[r]\n                r -= 1\n            else:\n                i += 1",
        "plain": "把只含 0、1、2 的数组原地分成连续的 0 段、1 段和 2 段。",
        "example": {
          "input": "nums = [2, 0, 2, 1, 0]",
          "output": "nums 被改成 [0, 0, 1, 2, 2]",
          "explanation": "把 0 全放前面，1 居中，2 全放后面。只能改动原有数组，不能把元素增删。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0075.sort-colors.html",
        "variants": [
          {
            "title": "计数排序：两趟扫描",
            "cost": "O(n) 时间，O(1) 空间",
            "code": "class Solution:\n    def sortColors(self, nums):\n        # 先分别数出 0、1、2 的个数。\n        counts = [0, 0, 0]\n        for value in nums:\n            counts[value] += 1\n        i = 0\n        # 按 0 到 2 的顺序，多次写回对应数字，次数用初始计数决定。\n        for value, count in enumerate(counts):\n            for _ in range(count):\n                nums[i] = value\n                i += 1",
            "walkthrough": [
              {
                "line": 4,
                "text": "先分别数出 0、1、2 的个数。"
              },
              {
                "line": 9,
                "text": "按 0 到 2 的顺序，多次写回对应数字，次数用初始计数决定。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "l 之前摆好 0，r 之后摆好 2，i 是正在检查的位置。"
          },
          {
            "line": 7,
            "text": "遇到 0 就交换到左边；交换回来的位置已经处理过，l 和 i 都前进。"
          },
          {
            "line": 12,
            "text": "遇到 2 就交换到右边，但换回的新值还没检查，只缩小 r；遇到 1 直接推进 i。"
          }
        ]
      },
      {
        "id": 31,
        "title": "下一个排列",
        "slug": "next-permutation",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def nextPermutation(self, nums):\n        # 从倒数第二项向左找第一个比后邻小的位置；找不到表示整个数组已是最大排列。\n        i = len(nums)-2\n        while i >= 0 and nums[i] >= nums[i+1]:\n            i -= 1\n        # 找到后，从尾部选第一个大于 nums[i] 的值交换，它是能让排列变大的最小替换值。\n        if i >= 0:\n            j = len(nums)-1\n            while nums[j] <= nums[i]:\n                j -= 1\n            nums[i], nums[j] = nums[j], nums[i]\n        # 双指针反转后缀，使它达到最小顺序；如果没有找到上升位置，就反转整个数组。\n        l, r = i+1, len(nums)-1\n        while l < r:\n            nums[l], nums[r] = nums[r], nums[l]\n            l += 1\n            r -= 1",
        "plain": "原地把排列改成字典序紧接着的下一种排列；若已最大则回到最小排列。",
        "example": {
          "input": "nums = [2, 4, 1, 3]",
          "output": "nums 被改成 [2, 4, 3, 1]",
          "explanation": "像比较四位数一样按从左到右排序：2431 比 2413 大，是用这四个数字能拼出的、紧挨着它的下一个排列。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0031.next-permutation.html",
        "walkthrough": [
          {
            "line": 4,
            "text": "从倒数第二项向左找第一个比后邻小的位置；找不到表示整个数组已是最大排列。"
          },
          {
            "line": 8,
            "text": "找到后，从尾部选第一个大于 nums[i] 的值交换，它是能让排列变大的最小替换值。"
          },
          {
            "line": 14,
            "text": "双指针反转后缀，使它达到最小顺序；如果没有找到上升位置，就反转整个数组。"
          }
        ]
      },
      {
        "id": 287,
        "title": "寻找重复数",
        "slug": "find-the-duplicate-number",
        "level": "MEDIUM",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def findDuplicate(self, nums):\n        # 把 nums[x] 当成从下标 x 出发的下一站，慢指针走一步，快指针走两步。\n        slow = fast = 0\n        while True:\n            slow = nums[slow]\n            fast = nums[nums[fast]]\n            # 两指针进环后一定会相遇；相遇时先结束第一段循环。\n            if slow == fast:\n                break\n        # 一根从 0 再走，另一根留在相遇处，都改为每次走一步；再相遇的入口就是重复数字。\n        entry = 0\n        while entry != slow:\n            entry, slow = nums[entry], nums[slow]\n        return entry",
        "plain": "有 n+1 个数字，但每个都只能取 1 到 n。只有一种数字出现了不止一次，找出那个值。不能改数组，也不能额外开一个随数组变大的表。",
        "example": {
          "input": "nums = [2, 4, 3, 1, 3]",
          "output": "3",
          "explanation": "数组长 5，元素都在 1 到 4 之间；3 在不同位置出现了两次。只交这个重复的数，并且不能修改数组。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0287.find-the-duplicate-number.html",
        "variants": [
          {
            "title": "按值域二分，数有多少值不大于中点",
            "cost": "O(n log n) 时间，O(1) 空间",
            "code": "class Solution:\n    def findDuplicate(self, nums):\n        # 在 1 到 len(nums) - 1 的值域里搜索。\n        lo, hi = 1, len(nums) - 1\n        while lo < hi:\n            mid = (lo + hi) // 2\n            # 统计不大于 mid 的数字个数；超过 mid 说明重复值落在小的一半，否则去大的一半。\n            count = sum(value <= mid for value in nums)\n            if count > mid:\n                hi = mid\n            else:\n                lo = mid + 1\n        # 范围缩到一个值时返回它。\n        return lo",
            "walkthrough": [
              {
                "line": 4,
                "text": "在 1 到 len(nums) - 1 的值域里搜索。"
              },
              {
                "line": 8,
                "text": "统计不大于 mid 的数字个数；超过 mid 说明重复值落在小的一半，否则去大的一半。"
              },
              {
                "line": 14,
                "text": "范围缩到一个值时返回它。"
              }
            ]
          }
        ],
        "walkthrough": [
          {
            "line": 4,
            "text": "把 nums[x] 当成从下标 x 出发的下一站，慢指针走一步，快指针走两步。"
          },
          {
            "line": 9,
            "text": "两指针进环后一定会相遇；相遇时先结束第一段循环。"
          },
          {
            "line": 12,
            "text": "一根从 0 再走，另一根留在相遇处，都改为每次走一步；再相遇的入口就是重复数字。"
          }
        ]
      }
    ]
  }
];
