window.HOT100 = [
  {
    "name": "哈希",
    "questions": [
      {
        "id": 1,
        "title": "两数之和",
        "slug": "two-sum",
        "level": "EASY",
        "idea": "遍历到 x 时，只需查之前有没有 target−x。先查再存，避免同一元素用两次。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def twoSum(self, nums, target):\n        seen = {}\n        for i, x in enumerate(nums):\n            if target - x in seen:\n                return [seen[target - x], i]\n            seen[x] = i\n",
        "structure": "哈希表：键是扫过的数，值是其下标。",
        "method": "补数查找",
        "steps": "从左向右取出 x 和下标 i；查表中有没有 target−x，有就返回那一项的下标和 i；否则记下 x 的位置。",
        "pitfall": "[3,3]、目标 6 要等读到第二个 3 才能配对。先查后存，保证下标不同。",
        "plain": "给你一排数字和一个目标值。从里面挑两个不同位置，让这两个数加起来刚好等于目标。最后交两个位置的下标，从 0 开始数。题目保证有一组答案。",
        "example": {
          "input": "nums = [8, 3, 6, 2]；target = 9",
          "output": "[1, 2]",
          "explanation": "3 和 6 加起来是 9。题目要的是它们从 0 开始数的位置，所以交 [1, 2]，不是 [3, 6]。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0001.two-sum.html"
      },
      {
        "id": 49,
        "title": "字母异位词分组",
        "slug": "group-anagrams",
        "level": "MEDIUM",
        "idea": "用排序后的字母串给每个单词贴标签，标签相同就放进同一组。",
        "cost": "O(n(k+1) log(k+2)) 时间，O(n(k+1)) 空间；k 为最大词长",
        "code": "class Solution:\n    def groupAnagrams(self, strs):\n        from collections import defaultdict\n\n        groups = defaultdict(list)\n        for word in strs:\n            signature = ''.join(sorted(word))\n            groups[signature].append(word)\n        return list(groups.values())\n",
        "structure": "defaultdict(list)：键是排序后的字母串，值是原单词列表。",
        "method": "排序得到统一签名",
        "steps": "把单词字母排序后拼成签名，直接往对应列表追加原词；字典负责自动创建空组。",
        "pitfall": "rat 和 tar 的签名都是 art。返回原词，不能把签名当成答案。",
        "plain": "把一批小写英文单词分堆。如果两个单词可以只靠重新排列字母变成对方，就放在同一堆。同一个字母有几份也必须相同。",
        "example": {
          "input": "strs = [\"rat\", \"tar\", \"art\", \"top\"]",
          "output": "[[\"rat\", \"tar\", \"art\"], [\"top\"]]",
          "explanation": "前三个词都能用同一套字母重新排出来；top 和它们用的字母不一样，要另成一组。组与组之间的顺序不限。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0049.group-anagrams.html"
      },
      {
        "id": 128,
        "title": "最长连续序列",
        "slug": "longest-consecutive-sequence",
        "level": "MEDIUM",
        "idea": "去重后只从没有前驱 x−1 的数字出发，沿 x+1 递增。每段只扫描一次。",
        "cost": "平均 O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def longestConsecutive(self, nums):\n        values = set(nums)\n        best = 0\n        for x in values:\n            if x - 1 not in values:\n                end = x\n                while end in values:\n                    end += 1\n                best = max(best, end - x)\n        return best\n",
        "structure": "哈希集合：去重，并支持快速判断数字是否存在。",
        "method": "只从连续段的起点扩展",
        "steps": "遍历集合中的 x；若 x−1 存在，跳过这个内部点；否则从 x 逐步查找后继，遇到首个缺失值后更新长度。",
        "pitfall": "[1,2,2,3] 长度是 3。不能从每个数字都向后扫，否则长连续段会反复扫描。",
        "plain": "在未排序数组中找最长的连续整数序列，元素不必在原数组中相邻。",
        "example": {
          "input": "nums = [8, 4, 2, 3, 3, 10]",
          "output": "3",
          "explanation": "2、3、4 在数轴上连成一段，尽管它们在数组里没有按顺序排着。两个 3 只算一个。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0128.longest-consecutive-sequence.html"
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
        "idea": "写指针指向下一个非零位置。先顺序压紧非零值，再把剩余位置填零。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def moveZeroes(self, nums):\n        write = 0\n        for x in nums:\n            if x != 0:\n                nums[write] = x\n                write += 1\n        for i in range(write, len(nums)):\n            nums[i] = 0\n",
        "structure": "原数组加一个写指针；写指针之前是已经排好的非零前缀。",
        "method": "稳定压缩，再填零",
        "steps": "依次读每个元素；非零就写入 write 并推进它；扫完后将 write 到末尾填成零。",
        "pitfall": "写指针不会超前，因此不会覆盖未扫描的值。不要先排序，会打乱非零元素的顺序。",
        "plain": "原地把所有零移到末尾，同时保持非零值的相对顺序。",
        "example": {
          "input": "nums = [0, 5, 0, 2, 9]",
          "output": "nums 被改成 [5, 2, 9, 0, 0]",
          "explanation": "把零挪走后，5、2、9 的先后顺序不能改变。交的是对原数组的修改，不是新数组。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0283.move-zeroes.html"
      },
      {
        "id": 11,
        "title": "盛最多水的容器",
        "slug": "container-with-most-water",
        "level": "MEDIUM",
        "idea": "容量由较矮的线限制。宽度只能变小，保留矮线不可能得到更优结果，所以每次移动矮的一侧。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def maxArea(self, height):\n        l, r = 0, len(height) - 1\n        best = 0\n        while l < r:\n            best = max(best, (r - l) * min(height[l], height[r]))\n            if height[l] <= height[r]:\n                l += 1\n            else:\n                r -= 1\n        return best\n",
        "structure": "高度数组加左右下标，分别指向容器两侧。",
        "method": "双指针贪心排除",
        "steps": "先计算两端围成的面积。若左边较矮或等高，则舍弃左边；否则舍弃右边。重复直到两端相遇。",
        "pitfall": "舍弃前先算面积。固定矮边时，向内移动另一边只会让宽度变小，高度上限仍是这条矮边。",
        "plain": "选两条竖线，使它们与底边围出的容器装水最多。",
        "example": {
          "input": "height = [2, 6, 3, 5]",
          "output": "10",
          "explanation": "选下标 1 和 3：相距 2 格，短边高 5，装水量是 2×5。选最外两根虽然更宽，但矮边只有 2，装不了这么多。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0011.container-with-most-water.html"
      },
      {
        "id": 15,
        "title": "三数之和",
        "slug": "3sum",
        "level": "MEDIUM",
        "idea": "先排序，固定一个数，剩下用左右指针找补数。固定数和匹配后的指针都要跳过重复值。",
        "cost": "O(n²) 时间，O(n) 排序空间，不计结果",
        "code": "class Solution:\n    def threeSum(self, nums):\n        nums.sort()\n        ans = []\n        for i, x in enumerate(nums):\n            if x > 0:\n                break\n            if i and x == nums[i - 1]:\n                continue\n            l, r = i + 1, len(nums) - 1\n            while l < r:\n                s = x + nums[l] + nums[r]\n                if s < 0:\n                    l += 1\n                elif s > 0:\n                    r -= 1\n                else:\n                    ans.append([x, nums[l], nums[r]])\n                    l += 1\n                    r -= 1\n                    while l < r and nums[l] == nums[l - 1]:\n                        l += 1\n                    while l < r and nums[r] == nums[r + 1]:\n                        r -= 1\n        return ans\n",
        "structure": "排序数组、左右指针和结果列表。",
        "method": "排序后固定一项，把三数和化成两数和",
        "steps": "依次固定 x，左右指针夹住剩余区间；三数和小于零就推进左端，大于零则回退右端；等于零就记录并跳过两端重复值。",
        "pitfall": "固定位置也要去重。例如 [-2,0,0,2,2] 只能返回一组 [-2,0,2]。",
        "plain": "从数组里拿三个不同位置的数字，要求它们加起来是 0。把所有能做到的三数组合都列出来；同样三个值换个顺序，或换用另一个相同的值，不要重复列。",
        "example": {
          "input": "nums = [-3, 1, 2, 0, -1, 1]",
          "output": "[[-3, 1, 2], [-1, 0, 1]]",
          "explanation": "这两组分别加起来都是 0；虽然数组里有两个 1，换用另一个 1 不算新的一组。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0015.3sum.html"
      },
      {
        "id": 42,
        "title": "接雨水",
        "slug": "trapping-rain-water",
        "level": "HARD",
        "idea": "每格的水面由左右最高墙中较矮的一侧决定。双指针每轮先更新两侧的墙高，再结算较低一侧的积水。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def trap(self, height):\n        left, right = 0, len(height) - 1\n        left_max = right_max = water = 0\n        while left <= right:\n            left_max = max(left_max, height[left])\n            right_max = max(right_max, height[right])\n            if left_max <= right_max:\n                water += left_max - height[left]\n                left += 1\n            else:\n                water += right_max - height[right]\n                right -= 1\n        return water\n",
        "structure": "两根下标和两个最高高度，无需另外存数组。",
        "method": "双指针，从限制积水的那端向中间处理",
        "steps": "更新左右最高高度。若左最高不大于右最高，右侧已有足够高的墙，当前左格的水深就是左最高减柱高；结算后左指针前进。否则对称处理右格。",
        "pitfall": "先更新最高高度再相减。较高的一侧不能先结算，因为未扫到的墙仍可能改变它的水位。",
        "plain": "给出宽度均为 1 的柱子高度，求下雨后总积水量。",
        "example": {
          "input": "height = [4, 1, 2, 3]",
          "output": "3",
          "explanation": "左右墙围住的水面高 3。高度 1 的位置存 2 格，高度 2 的位置存 1 格，两端外侧没有墙，不存水。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0042.trapping-rain-water.html"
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
        "idea": "记录字符最近出现的位置。遇到重复字符时，左端跳到上次位置之后，但不能后退。",
        "cost": "O(n) 时间，O(字符种数) 空间",
        "code": "class Solution:\n    def lengthOfLongestSubstring(self, s):\n        last = {}\n        left = best = 0\n        for right, c in enumerate(s):\n            left = max(left, last.get(c, -1) + 1)\n            last[c] = right\n            best = max(best, right - left + 1)\n        return best\n",
        "structure": "哈希表存每个字符最后出现的下标；左右边界组成当前窗口。",
        "method": "可变长度滑动窗口",
        "steps": "右端读入字符 c，令左端取原位置和 last[c]+1 的较大者；更新 last[c]，再计算当前窗口长度。",
        "pitfall": "abba 扫到最后一个 a 时，左端不能移回去；取最大值就是为了守住这一不变量。",
        "plain": "求字符串中不含重复字符的最长连续片段的长度。",
        "example": {
          "input": "s = \"pqqrs\"",
          "output": "3",
          "explanation": "从第二个 q 开始，qrs 连着且没有重复。p、q、r、s 虽然可这样挑出来，但中间跳了字符，不能算长度 4。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0003.longest-substring-without-repeating-characters.html"
      },
      {
        "id": 438,
        "title": "找到字符串中所有字母异位词",
        "slug": "find-all-anagrams-in-a-string",
        "level": "MEDIUM",
        "idea": "窗口长度固定为 p 的长度。每移动一格只更新入窗和出窗字符，比较 26 项字符计数。",
        "cost": "O(26n+m) 时间，O(26) 空间",
        "code": "class Solution:\n    def findAnagrams(self, s, p):\n        m = len(p)\n        need, window = [0] * 26, [0] * 26\n        for c in p:\n            need[ord(c) - 97] += 1\n        ans = []\n        for i, c in enumerate(s):\n            window[ord(c) - 97] += 1\n            if i >= m:\n                window[ord(s[i - m]) - 97] -= 1\n            if i + 1 >= m and window == need:\n                ans.append(i - m + 1)\n        return ans\n",
        "structure": "两个 26 格计数数组：一个存 p 的字母频次，一个存窗口频次。",
        "method": "固定长度滑动窗口",
        "steps": "预先统计 p；逐个加入 s 的新字符，超过长度就移除最早的字符；窗口满时比较两张表，匹配则记录起点。",
        "pitfall": "比较的是频次，不是种类。p=abb 时，aba 即使字符种类一样也不匹配。",
        "plain": "找出 s 中所有和 p 互为字母异位词的连续片段起点。",
        "example": {
          "input": "s = \"abaac\"；p = \"aa\"",
          "output": "[2]",
          "explanation": "只有从下标 2 开始的两字窗口是 aa。要对上每个字母的次数，ab 或 ba 都不行。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0438.find-all-anagrams-in-a-string.html"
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
        "idea": "当前前缀和为 s 时，每个此前出现的 s−k 都对应一个答案。预先加入空前缀 0。",
        "cost": "平均 O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def subarraySum(self, nums, k):\n        freq = {0: 1}\n        s = ans = 0\n        for x in nums:\n            s += x\n            ans += freq.get(s - k, 0)\n            freq[s] = freq.get(s, 0) + 1\n        return ans\n",
        "structure": "一个累计前缀和，加一张保存历史前缀和出现次数的哈希表。",
        "method": "前缀和作差计数",
        "steps": "先把空前缀 0 记一次；每读一个数更新当前前缀 s；把历史 s−k 的次数加到答案，再把 s 记入表。",
        "pitfall": "必须先计数后入表，避免 k=0 时统计空子数组。负数使窗口和不再单调，普通滑窗不适用。",
        "plain": "统计和恰好为 k 的非空连续子数组个数，数组可含负数。",
        "example": {
          "input": "nums = [2, -2, 2]；k = 2",
          "output": "3",
          "explanation": "两个单独的 2 各算一段，整个 [2,-2,2] 也算一段。相同数值但起点不同的段分别计数。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0560.subarray-sum-equals-k.html"
      },
      {
        "id": 239,
        "title": "滑动窗口最大值",
        "slug": "sliding-window-maximum",
        "level": "HARD",
        "idea": "队列保存下标，值从队首到队尾递减。清理过期下标后，较大的新值淘汰更早且不大的候选。",
        "cost": "O(n) 时间，O(k) 空间",
        "code": "class Solution:\n    def maxSlidingWindow(self, nums, k):\n        from collections import deque\n        q, ans = deque(), []\n        for i, x in enumerate(nums):\n            if q and q[0] <= i - k:\n                q.popleft()\n            while q and nums[q[-1]] <= x:\n                q.pop()\n            q.append(i)\n            if i >= k - 1:\n                ans.append(nums[q[0]])\n        return ans\n",
        "structure": "双端队列存下标，队首到队尾对应值递减。",
        "method": "单调队列维护窗口最大值",
        "steps": "先移除在窗口外的队首；再从队尾移除不大于新值的下标；新下标入队。窗口满后，读取队首对应的值。",
        "pitfall": "较晚且不小的元素足以替代旧元素。保存下标才能判断过期，不能只存值。",
        "plain": "拿一个只能框住 k 个相邻数字的窗口，从数组左边开始，每次往右挪一格。每停一次，记下框里最大的数。按经过的先后顺序交出这些最大值。",
        "example": {
          "input": "nums = [4, 1, 6, 2, 5]；k = 3",
          "output": "[6, 6, 6]",
          "explanation": "窗口依次是 [4,1,6]、[1,6,2]、[6,2,5]，都包含 6，所以每次报告的最大值都是 6。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0239.sliding-window-maximum.html"
      },
      {
        "id": 76,
        "title": "最小覆盖子串",
        "slug": "minimum-window-substring",
        "level": "HARD",
        "idea": "右端扩展直到欠缺数归零，左端收缩到刚好失去覆盖。只在窗口有效时更新答案。",
        "cost": "O(n+m) 时间，O(字符种数) 空间",
        "code": "class Solution:\n    def minWindow(self, s, t):\n        from collections import Counter\n        if not t:\n            return ''\n        need = Counter(t)\n        missing, left = len(t), 0\n        start, size = 0, len(s) + 1\n        for right, c in enumerate(s):\n            if need[c] > 0:\n                missing -= 1\n            need[c] -= 1\n            while missing == 0:\n                if right - left + 1 < size:\n                    start, size = left, right - left + 1\n                d = s[left]\n                need[d] += 1\n                if need[d] > 0:\n                    missing += 1\n                left += 1\n        return s[start:start + size] if size <= len(s) else ''\n",
        "structure": "频次表记录各字符还缺几次，missing 记录总欠缺量。",
        "method": "先扩张、再尽量收缩的滑动窗口",
        "steps": "右端加入字符，抵扣需求；指标为零后，反复记录候选、移出左端；移出后重新缺字符时，停止收缩。",
        "pitfall": "频次为负表示窗口内有多余字符。t=AABC 时必须覆盖两个 A，不能只看字符是否出现过。",
        "plain": "在 s 里圈出一小段连续字符，让 t 需要的字母都在里面。t 里某个字母出现两次，圈里也至少要有两次。找到最短的一段，实在圈不出来就交空串。",
        "example": {
          "input": "s = \"AXBAAC\"；t = \"AAC\"",
          "output": "\"AAC\"",
          "explanation": "窗口必须有两个 A 和一个 C，拿到一个 A 还不够。末尾三格刚好齐全，已经短到不能再短。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0076.minimum-window-substring.html"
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
        "idea": "以当前位置结尾的最优和，要么延续上一段，要么从当前值重新开始。用首元素初始化以处理全负数组。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def maxSubArray(self, nums):\n        end = best = nums[0]\n        for i in range(1, len(nums)):\n            x = nums[i]\n            end = max(x, end + x)\n            best = max(best, end)\n        return best\n",
        "structure": "两个标量分别保存以当前位置结尾的最大和与全局最大和。",
        "method": "Kadane 动态规划",
        "steps": "用首元素初始化；读到 x 后比较只取 x 与把 x 接到前一段，得到当前最优结尾；再更新全局最大和。",
        "pitfall": "全负数组也必须选非空的一段，如 [-3,-1] 的答案是 -1，不是 0。",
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
            "idea": "两个整数记录当前段和全局最佳。每读一个数先更新答案；当前段和小于 0 时清空，因为带着负前缀只会拖累下一段。全负数组也能正确取到最大单项。",
            "cost": "O(n) 时间，O(1) 空间",
            "code": "class Solution:\n    def maxSubArray(self, nums):\n        best = nums[0]\n        total = 0\n        for x in nums:\n            total += x\n            best = max(best, total)\n            if total < 0:\n                total = 0\n        return best\n"
          }
        ]
      },
      {
        "id": 56,
        "title": "合并区间",
        "slug": "merge-intervals",
        "level": "MEDIUM",
        "idea": "按起点排序。新区间与最后一个结果相交时只扩大右端，否则另起一段。",
        "cost": "O(n log n) 时间，O(n) 排序空间，不计结果",
        "code": "class Solution:\n    def merge(self, intervals):\n        intervals.sort()\n        ans = []\n        for l, r in intervals:\n            if ans and l <= ans[-1][1]:\n                ans[-1][1] = max(ans[-1][1], r)\n            else:\n                ans.append([l, r])\n        return ans\n",
        "structure": "排序后的区间数组与保存合并结果的列表。",
        "method": "按起点排序，线性归并",
        "steps": "依次读区间 [l,r]。若 l 不大于结果末段的右端，合并并取较大的右端；否则追加新区间。",
        "pitfall": "[1,4] 和 [4,5] 在端点处相交。遇到被包含的区间时不能把右端缩小。",
        "plain": "合并所有相交的闭区间，返回覆盖范围相同的一组不重叠区间。",
        "example": {
          "input": "intervals = [[5,7], [1,4], [4,6], [10,12]]",
          "output": "[[1,7], [10,12]]",
          "explanation": "[1,4] 和 [4,6] 在 4 碰到，合起来又碰到 [5,7]；[10,12] 与其它段有空隙，单独保留。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0056.merge-intervals.html"
      },
      {
        "id": 189,
        "title": "轮转数组",
        "slug": "rotate-array",
        "level": "MEDIUM",
        "idea": "把 k 对长度取模。整体反转把尾段移到前面，再分别反转前后两段恢复段内顺序。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def rotate(self, nums, k):\n        n = len(nums)\n        k %= n\n        def reverse(l, r):\n            while l < r:\n                nums[l], nums[r] = nums[r], nums[l]\n                l += 1\n                r -= 1\n        reverse(0, n - 1)\n        reverse(0, k - 1)\n        reverse(k, n - 1)\n",
        "structure": "原数组和用于交换元素的左右下标。",
        "method": "三次反转",
        "steps": "k 先对 n 取模。反转全数组后，原尾部 k 项来到前面；分别反转前 k 项和其余项，恢复两段内部顺序。",
        "pitfall": "[1,2,3,4,5] 右移 2 得到 [4,5,1,2,3]。这里只交换原数组元素，不创建切片。",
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
            "idea": "先复制一份旧数组，这样写回不会覆盖待移动的数字。旧下标 i 的元素落在 (i+k) % n。比三次反转直观，需要多存一份数组。",
            "cost": "O(n) 时间，O(n) 空间",
            "code": "class Solution:\n    def rotate(self, nums, k):\n        for i, x in enumerate(nums[:]):\n            nums[(i + k) % len(nums)] = x\n"
          }
        ]
      },
      {
        "id": 238,
        "title": "除了自身以外数组的乘积",
        "slug": "product-of-array-except-self",
        "level": "MEDIUM",
        "idea": "第一遍把左侧乘积写入结果；第二遍从右向左，用一个变量记录右侧乘积并乘入。",
        "cost": "O(n) 时间，O(1) 空间，不计结果",
        "code": "class Solution:\n    def productExceptSelf(self, nums):\n        ans = [1] * len(nums)\n        left = right = 1\n        for i, x in enumerate(nums):\n            ans[i] = left\n            left *= x\n        for i in range(len(nums) - 1, -1, -1):\n            ans[i] *= right\n            right *= nums[i]\n        return ans\n",
        "structure": "答案数组兼作前缀乘积表，另用两个变量累计前缀与后缀。",
        "method": "前缀乘积 × 后缀乘积",
        "steps": "先从左向右把当前位置之前的乘积写入答案；再从右向左乘上当前位置之后的乘积。两遍都是先使用累计值，再把当前元素乘进去。",
        "pitfall": "不能把当前位置算进乘积；有零也不需要特殊分支或除法。",
        "plain": "对每个位置求其余元素的乘积，不能使用除法，要求线性时间。",
        "example": {
          "input": "nums = [2, 0, 5]",
          "output": "[0, 10, 0]",
          "explanation": "计算第 1 格（值为 0）时把它自己拿掉，所以是 2×5；计算另外两格时都还乘到 0。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0238.product-of-array-except-self.html"
      },
      {
        "id": 41,
        "title": "缺失的第一个正数",
        "slug": "first-missing-positive",
        "level": "HARD",
        "idea": "答案在 1 到 n+1。把范围内的 x 交换到 x−1 下标；目标位置已有 x 时停止。第一个不匹配的位置就是答案。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def firstMissingPositive(self, nums):\n        n = len(nums)\n        for i in range(n):\n            while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:\n                j = nums[i] - 1\n                nums[i], nums[j] = nums[j], nums[i]\n        for i, x in enumerate(nums, 1):\n            if i != x:\n                return i\n        return n + 1\n",
        "structure": "把原数组当作就地哈希表：数字 x 的目标槽位是 x−1。",
        "method": "原地定位后寻找首个空缺",
        "steps": "遍历每个槽位；只要当前 x 在 1 到 n 之间，且其槽位里的值不是 x，就交换过去；再从前向后找第一个不匹配的位置。",
        "pitfall": "要检查目标槽已有同值的情况，否则 [1,1] 之类的重复值会导致死循环。",
        "plain": "求无序数组里缺失的最小正整数，要求线性时间和常量额外空间。",
        "example": {
          "input": "nums = [2, -4, 1, 5]",
          "output": "3",
          "explanation": "从 1 开始数，1 和 2 都有，3 第一个缺席。负数无关，后面的 5 也改变不了答案。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0041.first-missing-positive.html"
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
        "idea": "先单独记首行和首列是否含零。其余位置用首行、首列做标记，最后再处理首行首列。",
        "cost": "O(mn) 时间，O(1) 空间",
        "code": "class Solution:\n    def setZeroes(self, matrix):\n        m, n = len(matrix), len(matrix[0])\n        row = any(x == 0 for x in matrix[0])\n        col = any(r[0] == 0 for r in matrix)\n        for i in range(1, m):\n            for j in range(1, n):\n                if matrix[i][j] == 0:\n                    matrix[i][0] = matrix[0][j] = 0\n        for i in range(1, m):\n            for j in range(1, n):\n                if matrix[i][0] == 0 or matrix[0][j] == 0:\n                    matrix[i][j] = 0\n        if row:\n            for j in range(n):\n                matrix[0][j] = 0\n        if col:\n            for i in range(m):\n                matrix[i][0] = 0\n",
        "structure": "矩阵首行、首列兼作标记表，两个布尔量单独记它们原本是否含零。",
        "method": "分阶段标记，再写回",
        "steps": "先统计首行首列；扫描内部的零，在对应行首和列首做标记；按标记置零内部；最后处理首行首列。",
        "pitfall": "不能边发现零边把整行整列改零，否则新写入的零会制造虚假的标记。",
        "plain": "若矩阵某个值为零，将它所在的行和列原地全部置零。",
        "example": {
          "input": "matrix = [[7,0,4], [1,2,8]]",
          "output": "matrix 被改成 [[0,0,0], [1,0,8]]",
          "explanation": "原来的 0 在第 0 行、第 1 列，只把这两条线清零。新产生的 0 不会让其他行列再清零。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0073.set-matrix-zeroes.html"
      },
      {
        "id": 54,
        "title": "螺旋矩阵",
        "slug": "spiral-matrix",
        "level": "MEDIUM",
        "idea": "维护四条边界，按上、右、下、左收缩。遍历下边和左边前检查边界，避免最后一行或列重复。",
        "cost": "O(mn) 时间，O(1) 空间，不计结果",
        "code": "class Solution:\n    def spiralOrder(self, matrix):\n        t, b, l, r = 0, len(matrix) - 1, 0, len(matrix[0]) - 1\n        ans = []\n        while t <= b and l <= r:\n            for j in range(l, r + 1):\n                ans.append(matrix[t][j])\n            t += 1\n            for i in range(t, b + 1):\n                ans.append(matrix[i][r])\n            r -= 1\n            if t <= b:\n                for j in range(r, l - 1, -1):\n                    ans.append(matrix[b][j])\n                b -= 1\n            if l <= r:\n                for i in range(b, t - 1, -1):\n                    ans.append(matrix[i][l])\n                l += 1\n        return ans\n",
        "structure": "四个边界下标围住尚未读取的子矩阵。",
        "method": "按层模拟顺时针遍历",
        "steps": "读顶边后下移上界，读右边后左移右界，再依次读剩余的底边和左边；重复至边界交错。",
        "pitfall": "最后只剩一行或一列时很容易读两次。读底边、左边前分别检查对应边界。",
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
            "idea": "用圈数 offset 定位四条边。每边不读末端拐角，让下一边读它；如果中心剩下一行或一列，最后单独读。适合练习矩阵坐标。",
            "cost": "O(mn) 时间，O(1) 额外空间，不计结果",
            "code": "class Solution:\n    def spiralOrder(self, matrix):\n        m, n = len(matrix), len(matrix[0])\n        ans = []\n        for d in range(min(m, n) // 2):\n            b, r = m - 1 - d, n - 1 - d\n            ans.extend(matrix[d][j] for j in range(d, r))\n            ans.extend(matrix[i][r] for i in range(d, b))\n            ans.extend(matrix[b][j] for j in range(r, d, -1))\n            ans.extend(matrix[i][d] for i in range(b, d, -1))\n        d = min(m, n) // 2\n        if 2 * d < m and 2 * d < n:\n            if m <= n:\n                ans.extend(matrix[d][j] for j in range(d, n - d))\n            else:\n                ans.extend(matrix[i][d] for i in range(d, m - d))\n        return ans\n"
          }
        ]
      },
      {
        "id": 48,
        "title": "旋转图像",
        "slug": "rotate-image",
        "level": "MEDIUM",
        "idea": "先沿主对角线转置，再翻转每行。原坐标 (i,j) 就会变成 (j,n−1−i)。",
        "cost": "O(n²) 时间，O(1) 空间",
        "code": "class Solution:\n    def rotate(self, matrix):\n        for i in range(len(matrix)):\n            for j in range(i):\n                matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]\n        for row in matrix:\n            row.reverse()\n",
        "structure": "方阵原地存放结果，使用下标交换元素。",
        "method": "转置，再镜像",
        "steps": "先对每个 i>j 的元素与对称位置互换；然后把每一行反转。原坐标 (i,j) 先变为 (j,i)，再变成 (j,n−1−i)。",
        "pitfall": "转置只扫主对角线一侧，否则每对元素会被交换两次。反转的是每一行。",
        "plain": "把方阵原地顺时针旋转 90 度。",
        "example": {
          "input": "matrix = [[2,7], [4,9]]",
          "output": "matrix 被改成 [[4,2], [9,7]]",
          "explanation": "顺时针转四分之一圈，原左下角的 4 到左上，原左上角的 2 到右上。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0048.rotate-image.html"
      },
      {
        "id": 240,
        "title": "搜索二维矩阵 II",
        "slug": "search-a-2d-matrix-ii",
        "level": "MEDIUM",
        "idea": "从右上角开始。当前数太大就排除该列，太小就排除该行。",
        "cost": "O(m+n) 时间，O(1) 空间",
        "code": "class Solution:\n    def searchMatrix(self, matrix, target):\n        i, j = 0, len(matrix[0]) - 1\n        while i < len(matrix) and j >= 0:\n            x = matrix[i][j]\n            if x == target:\n                return True\n            if x > target:\n                j -= 1\n            else:\n                i += 1\n        return False\n",
        "structure": "行列有序的原矩阵，加一对坐标。",
        "method": "从右上角阶梯式排除",
        "steps": "右上角是当前行的最大候选、当前列的最小候选。比目标大就左移，比目标小就下移；相等立即返回。",
        "pitfall": "右上和左下具有一大一小两种比较方向。左上角太小时，不能直接排除一整行或列。",
        "plain": "在每行、每列都升序的矩阵里判断目标值是否存在。",
        "example": {
          "input": "matrix = [[1,6,9], [3,7,14]]；target = 7",
          "output": "True",
          "explanation": "7 在第 1 行第 1 列，所以只需回答「找得到」。行和列各自有序，但把每行依次拼起来不一定有序。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0240.search-a-2d-matrix-ii.html"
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
        "idea": "两指针走完各自链表后交换起点，走过同样长度后，要么在公共尾部相遇，要么同时到空。",
        "cost": "O(m+n) 时间，O(1) 空间",
        "code": "class Solution:\n    def getIntersectionNode(self, headA, headB):\n        a, b = headA, headB\n        while a is not b:\n            a = headB if a is None else a.next\n            b = headA if b is None else b.next\n        return a\n",
        "structure": "单链表和两根引用，比较节点对象本身。",
        "method": "双指针换起点，消除长度差",
        "steps": "a 从 A 开始，b 从 B 开始；到空时各自跳到另一条链的头。两人走过 A+B 和 B+A 的等长路线，在共享后缀上对齐。",
        "pitfall": "节点值相同不代表相交。没有共享节点时，两指针最后同时为 None。",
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
            "idea": "先把 A 上的节点对象记入集合，再沿 B 找第一个命中项。值相同不代表节点相同。比双指针直观，但占用额外空间。",
            "cost": "O(m+n) 时间，O(m) 空间",
            "code": "class Solution:\n    def getIntersectionNode(self, headA, headB):\n        seen = set()\n        while headA:\n            seen.add(headA)\n            headA = headA.next\n        while headB and headB not in seen:\n            headB = headB.next\n        return headB\n"
          }
        ]
      },
      {
        "id": 206,
        "title": "反转链表",
        "slug": "reverse-linked-list",
        "level": "EASY",
        "idea": "逐个反转 next；改指针之前先保存未处理部分的入口。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def reverseList(self, head):\n        prev = None\n        while head:\n            nxt = head.next\n            head.next = prev\n            prev, head = head, nxt\n        return prev\n",
        "structure": "三个引用 prev、head、nxt：分别记已翻转链、当前节点、未处理后缀。",
        "method": "迭代调整 next",
        "steps": "先保存当前节点的原 next；让当前节点指向 prev；将 prev 移到当前节点，head 移到保存的 nxt。",
        "pitfall": "不先保存 nxt 会失去剩余链表。扫描结束时 prev 是新头，原头的 next 已是 None。",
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
            "idea": "先翻转当前头之后的整段；然后把原本指向下一节点的箭头反过来，并清空原头的 next。链长时优先用迭代版，避免递归过深。",
            "cost": "O(n) 时间，O(n) 递归栈空间",
            "code": "class Solution:\n    def reverseList(self, head):\n        if not head or not head.next:\n            return head\n        second = head.next\n        new_head = self.reverseList(second)\n        second.next = head\n        head.next = None\n        return new_head\n"
          }
        ]
      },
      {
        "id": 234,
        "title": "回文链表",
        "slug": "palindrome-linked-list",
        "level": "EASY",
        "idea": "先把链表读成列表，再从列表两端向中间比较。这样不用反转链表，也不需要恢复指针。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def isPalindrome(self, head):\n        values = []\n        while head:\n            values.append(head.val)\n            head = head.next\n\n        left, right = 0, len(values) - 1\n        while left < right:\n            if values[left] != values[right]:\n                return False\n            left += 1\n            right -= 1\n        return True\n",
        "structure": "值列表和左右下标。",
        "method": "链表转列表，再用双指针比较",
        "steps": "顺着 next 记录每个节点的值。左右指针从两端开始，值不同就返回 False；全部配对成功就返回 True。",
        "pitfall": "这个版本更容易读，但要 O(n) 额外空间。题目的常量空间进阶可以看代码随想录里的后半链反转法。",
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
            "idea": "快指针走两步，慢指针走一步，停在前半链尾。反转后半条链，逐项和前半比较，最后翻转回来。适合常量空间进阶。",
            "cost": "O(n) 时间，O(1) 空间",
            "code": "class Solution:\n    def isPalindrome(self, head):\n        if not head:\n            return True\n\n        def reverse(node):\n            previous = None\n            while node:\n                after = node.next\n                node.next = previous\n                previous, node = node, after\n            return previous\n\n        middle = fast = head\n        while fast.next and fast.next.next:\n            middle, fast = middle.next, fast.next.next\n\n        tail = reverse(middle.next)\n        left, right = head, tail\n        equal = True\n        while right:\n            if left.val != right.val:\n                equal = False\n                break\n            left, right = left.next, right.next\n\n        middle.next = reverse(tail)\n        return equal\n"
          }
        ]
      },
      {
        "id": 141,
        "title": "环形链表",
        "slug": "linked-list-cycle",
        "level": "EASY",
        "idea": "快指针每次走两步，慢指针走一步。有环时两者终会相遇；无环时快指针先走到尾端。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def hasCycle(self, head):\n        slow = fast = head\n        while fast and fast.next:\n            slow, fast = slow.next, fast.next.next\n            if slow is fast:\n                return True\n        return False\n",
        "structure": "链表节点引用 slow 和 fast。",
        "method": "Floyd 快慢指针判环",
        "steps": "快指针每轮走两步，慢指针走一步；有环时相对距离每轮改变一格，终会相遇；快指针到空则无环。",
        "pitfall": "每轮先检查 fast 和 fast.next。用 is 比较节点，而不是比较 val。",
        "plain": "判断顺着链表的 next 走是否会重复到达同一节点。",
        "example": {
          "input": "链条是 8 → 3 → 1，但 1 的 next 指回节点 3",
          "output": "True",
          "explanation": "沿箭头会走 8、3、1、3、1……，永远到不了空。出现相同的数值本身不算有环。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0141.linked-list-cycle.html"
      },
      {
        "id": 142,
        "title": "环形链表 II",
        "slug": "linked-list-cycle-ii",
        "level": "MEDIUM",
        "idea": "快慢指针相遇后，把一根放回头部，两根每次各走一步。相遇时慢指针走过的总距离是环长的倍数，因此再次相遇处是入口。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def detectCycle(self, head):\n        slow = fast = head\n        while fast and fast.next:\n            slow, fast = slow.next, fast.next.next\n            if slow is fast:\n                while head is not slow:\n                    head, slow = head.next, slow.next\n                return head\n        return None\n",
        "structure": "链表上两个节点引用，不记录访问集合。",
        "method": "Floyd 判环后定位入口",
        "steps": "第一次相遇时慢指针的步数是环长的倍数。一根指针回到头，两根改为同时走一步：头指针走完入环前的距离时，另一根也恰到入口。",
        "pitfall": "首次相遇点不一定是入口；无环时直接返回 None，不进入第二阶段。",
        "plain": "若链表有环，返回进入环的第一个节点；否则返回 None。",
        "example": {
          "input": "链条是 4 → 9 → 6 → 2，但 2 的 next 指回节点 9",
          "output": "值为 9 的节点（下标 1）",
          "explanation": "先走完入环前的 4，再踏进 9 → 6 → 2 → 9。要交入口节点本身，不是返回下标或数字 9。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0142.linked-list-cycle-ii.html"
      },
      {
        "id": 21,
        "title": "合并两个有序链表",
        "slug": "merge-two-sorted-lists",
        "level": "EASY",
        "idea": "每次把两条链表头中较小的节点接上。只剩一条时，直接接上它的全部剩余节点。",
        "cost": "O(m+n) 时间，O(1) 空间",
        "code": "class Solution:\n    def mergeTwoLists(self, list1, list2):\n        dummy = tail = ListNode(0)\n        while list1 and list2:\n            if list1.val <= list2.val:\n                tail.next, list1 = list1, list1.next\n            else:\n                tail.next, list2 = list2, list2.next\n            tail = tail.next\n        tail.next = list1 or list2\n        return dummy.next\n",
        "structure": "两个有序链表、一个哑头和结果尾指针。",
        "method": "双路归并",
        "steps": "比较两个当前头，将较小者接到尾部并推进那条链。重复到一条链耗尽，将剩余链整体接上。",
        "pitfall": "哑头只负责统一接入逻辑，返回 dummy.next。这里复用原节点。",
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
            "idea": "比较两个链头，选较小的当本轮链头，把剩余的合并结果接到后面。任何一条先用完就接上另一条。链很长时迭代更稳。",
            "cost": "O(m+n) 时间，O(m+n) 递归栈空间",
            "code": "class Solution:\n    def mergeTwoLists(self, list1, list2):\n        if not list1 or not list2:\n            return list1 or list2\n        if list1.val > list2.val:\n            list1, list2 = list2, list1\n        list1.next = self.mergeTwoLists(list1.next, list2)\n        return list1\n"
          }
        ]
      },
      {
        "id": 2,
        "title": "两数相加",
        "slug": "add-two-numbers",
        "level": "MEDIUM",
        "idea": "逐位加两个节点及进位，用 divmod 拆出新进位和当前位。节点耗尽后仍需处理进位。",
        "cost": "O(m+n) 时间，O(1) 空间，不计新链表",
        "code": "class Solution:\n    def addTwoNumbers(self, l1, l2):\n        dummy = tail = ListNode(0)\n        carry = 0\n        while l1 or l2 or carry:\n            total = carry\n            if l1:\n                total += l1.val\n                l1 = l1.next\n            if l2:\n                total += l2.val\n                l2 = l2.next\n            carry, digit = divmod(total, 10)\n            tail.next = ListNode(digit)\n            tail = tail.next\n        return dummy.next\n",
        "structure": "两条逆序数字链、结果链的哑头与尾指针，以及进位变量。",
        "method": "模拟竖式加法",
        "steps": "每轮累加两个当前位及旧进位，缺位按 0；用 divmod 求进位和本位，创建结果节点。",
        "pitfall": "即使两个输入都遍历完，进位仍可能要求新增节点，如 99+1。",
        "plain": "两条链表按个位到高位存储两个非负整数；用同样格式返回它们的和。",
        "example": {
          "input": "l1：7 → 2；l2：8 → 4",
          "output": "5 → 7",
          "explanation": "链表第一位是个位，所以题目在算 27+48=75。结果仍从个位开始，先放 5，再放 7。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0002.add-two-numbers.html"
      },
      {
        "id": 19,
        "title": "删除链表的倒数第 N 个结点",
        "slug": "remove-nth-node-from-end-of-list",
        "level": "MEDIUM",
        "idea": "从哑节点出发先拉开 n 步，再同步移动到快指针位于尾节点；慢指针的下一个就是待删节点。",
        "cost": "O(链表长度) 时间，O(1) 空间",
        "code": "class Solution:\n    def removeNthFromEnd(self, head, n):\n        dummy = ListNode(0, head)\n        slow = fast = dummy\n        for _ in range(n):\n            fast = fast.next\n        while fast.next:\n            slow, fast = slow.next, fast.next\n        slow.next = slow.next.next\n        return dummy.next\n",
        "structure": "哑头和两根相距 n 步的指针。",
        "method": "固定间距的双指针",
        "steps": "快指针先从哑头前进 n 步；当它还没到尾部时，两根同时前进；最后用慢指针绕过下一个节点。",
        "pitfall": "要删除头节点时，慢指针停在哑头。没有哑头就需要另写分支。",
        "plain": "删除链表倒数第 n 个节点并返回头。",
        "example": {
          "input": "head：4 → 8 → 3 → 6；n = 3",
          "output": "4 → 3 → 6",
          "explanation": "从尾巴数：6 是第 1 个、3 是第 2 个、8 是第 3 个。把 8 摘掉，4 直接连 3。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0019.remove-nth-node-from-end-of-list.html"
      },
      {
        "id": 24,
        "title": "两两交换链表中的节点",
        "slug": "swap-nodes-in-pairs",
        "level": "MEDIUM",
        "idea": "设前驱后面是 a→b，把连接改为前驱→b→a→下一组，再以 a 为前驱。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def swapPairs(self, head):\n        dummy = prev = ListNode(0, head)\n        while prev.next and prev.next.next:\n            a, b = prev.next, prev.next.next\n            a.next = b.next\n            b.next = a\n            prev.next = b\n            prev = a\n        return dummy.next\n",
        "structure": "哑头、每组前驱以及待交换的 a、b 两个节点。",
        "method": "按组重新接线",
        "steps": "先让 a 指向 b 的后继，再令 b 指向 a、前驱指向 b；把 a 当成下一组前驱。",
        "pitfall": "先保住 b.next，避免丢掉余下节点。最后一组不足两个时直接保留。",
        "plain": "每两个相邻节点交换位置，末尾落单的节点保留。",
        "example": {
          "input": "head：9 → 2 → 5 → 4 → 7",
          "output": "2 → 9 → 4 → 5 → 7",
          "explanation": "第一对 9 和 2 交换位置，第二对 5 和 4 交换位置；7 落单就不动。交换的是节点本身。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0024.swap-nodes-in-pairs.html"
      },
      {
        "id": 25,
        "title": "K 个一组翻转链表",
        "slug": "reverse-nodes-in-k-group",
        "level": "HARD",
        "idea": "先探测整组是否存在。反转时把下一组起点当初始前驱，接好两端后继续处理。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def reverseKGroup(self, head, k):\n        dummy = before = ListNode(0, head)\n        while True:\n            end = before\n            for _ in range(k):\n                end = end.next\n                if end is None:\n                    return dummy.next\n            after, first = end.next, before.next\n            prev, cur = after, first\n            while cur is not after:\n                nxt = cur.next\n                cur.next = prev\n                prev, cur = cur, nxt\n            before.next = end\n            before = first\n",
        "structure": "哑头、组前驱、组尾及组后继，反转用常量个引用。",
        "method": "先检查整组，再原地反转",
        "steps": "从前驱先找第 k 个节点；找到后以组后继作为反转的初始前驱，逐个翻转本组，最后接回并推进组前驱。",
        "pitfall": "必须先确认有 k 个节点。翻转后原组头变成尾部，并且已经指向下一组。",
        "plain": "每 k 个节点翻转一次，不足 k 个的末尾节点保持原顺序。",
        "example": {
          "input": "head：8 → 4 → 2 → 6 → 9；k = 3",
          "output": "2 → 4 → 8 → 6 → 9",
          "explanation": "前三个是一整组，要倒过来；最后两个凑不够三个，所以仍是 6 在 9 前面。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0025.reverse-nodes-in-k-group.html",
        "variants": [
          {
            "title": "递归按组翻转",
            "idea": "先确认剩下的节点足够一组，再反转前 k 个，将原组头接到递归返回的下一组。k=1 时无需处理。组数很多时用主解法避免递归过深。",
            "cost": "O(n) 时间，O(n/k) 递归栈空间",
            "code": "class Solution:\n    def reverseKGroup(self, head, k):\n        if k == 1:\n            return head\n        end = head\n        for _ in range(k):\n            if not end:\n                return head\n            end = end.next\n        prev, node = None, head\n        while node is not end:\n            after = node.next\n            node.next = prev\n            prev, node = node, after\n        head.next = self.reverseKGroup(end, k)\n        return prev\n"
          }
        ]
      },
      {
        "id": 138,
        "title": "随机链表的复制",
        "slug": "copy-list-with-random-pointer",
        "level": "MEDIUM",
        "idea": "第一遍建立旧节点到新节点的映射，第二遍按映射复原两种指针。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def copyRandomList(self, head):\n        copies = {None: None}\n        cur = head\n        while cur:\n            copies[cur] = Node(cur.val)\n            cur = cur.next\n        cur = head\n        while cur:\n            copies[cur].next = copies[cur.next]\n            copies[cur].random = copies[cur.random]\n            cur = cur.next\n        return copies[head]\n",
        "structure": "哈希表把旧节点对象映射到新节点对象，并记 None→None。",
        "method": "两遍深复制",
        "steps": "第一遍仅创建新节点，建立一对一映射；第二遍用映射为它们写入 next 和 random。",
        "pitfall": "random 可能指向更后面的节点、自己或空。用节点身份作键，重复数值也不会混淆。",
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
            "idea": "每个旧节点后面插入它的副本；副本的 random 指向旧 random 之后的副本；最后拆开两条链并恢复原链。省去映射表，但需要暂时修改原链。",
            "cost": "O(n) 时间，O(1) 额外空间，不计新链",
            "code": "class Solution:\n    def copyRandomList(self, head):\n        if not head:\n            return None\n        old = head\n        while old:\n            old.next = Node(old.val, old.next)\n            old = old.next.next\n        old = head\n        while old:\n            clone = old.next\n            if old.random:\n                clone.random = old.random.next\n            old = clone.next\n        old, result = head, head.next\n        while old:\n            clone = old.next\n            old.next = clone.next\n            old = old.next\n            clone.next = old.next if old else None\n        return result\n"
          }
        ]
      },
      {
        "id": 148,
        "title": "排序链表",
        "slug": "sort-list",
        "level": "MEDIUM",
        "idea": "自底向上归并：每次切出两个长度至多 width 的有序段，依次归并接回；每轮把 width 加倍。",
        "cost": "O(n log n) 时间，O(1) 空间",
        "code": "class Solution:\n    def sortList(self, head):\n        n, cur = 0, head\n        while cur:\n            n += 1\n            cur = cur.next\n        def cut(node, size):\n            if not node:\n                return None\n            for _ in range(size - 1):\n                if not node.next:\n                    break\n                node = node.next\n            rest = node.next\n            node.next = None\n            return rest\n        dummy, width = ListNode(0, head), 1\n        while width < n:\n            tail, cur = dummy, dummy.next\n            while cur:\n                a = cur\n                b = cut(a, width)\n                cur = cut(b, width)\n                while a and b:\n                    if a.val <= b.val:\n                        tail.next, a = a, a.next\n                    else:\n                        tail.next, b = b, b.next\n                    tail = tail.next\n                tail.next = a or b\n                while tail.next:\n                    tail = tail.next\n            width *= 2\n        return dummy.next\n",
        "structure": "单链表与哑头、段起点和结果尾指针。",
        "method": "自底向上归并排序",
        "steps": "先数出长度。每轮切出两段宽度至多 width 的子链，按值归并接回；扫完整条链后宽度翻倍。",
        "pitfall": "子段必须切断且保留下次起点，否则可能误读下一段或接成环。迭代版不用递归栈。",
        "plain": "把单链表按节点值升序排序。",
        "example": {
          "input": "head：7 → 2 → 7 → 1",
          "output": "1 → 2 → 7 → 7",
          "explanation": "排序的是链表节点。两个值为 7 的节点都保留，返回排序后第一个节点。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0148.sort-list.html",
        "variants": [
          {
            "title": "自顶向下归并排序",
            "idea": "用快慢指针把链一分为二，分别排序，再用双指针合并。比自底向上更容易理解，但需要递归栈，不能满足常量额外空间的进阶要求。",
            "cost": "O(n log n) 时间，O(log n) 递归栈空间",
            "code": "class Solution:\n    def sortList(self, head):\n        if not head or not head.next:\n            return head\n        slow, fast = head, head.next\n        while fast and fast.next:\n            slow, fast = slow.next, fast.next.next\n        right = slow.next\n        slow.next = None\n        a, b = self.sortList(head), self.sortList(right)\n        dummy = tail = ListNode()\n        while a and b:\n            if b.val < a.val:\n                a, b = b, a\n            tail.next, a = a, a.next\n            tail = tail.next\n        tail.next = a or b\n        return dummy.next\n"
          }
        ]
      },
      {
        "id": 23,
        "title": "合并 K 个升序链表",
        "slug": "merge-k-sorted-lists",
        "level": "HARD",
        "idea": "最小堆维护各链当前头节点。弹出最小节点后只把它的后继放入堆；链下标用来打破同值比较。",
        "cost": "O(k+N log(k+1)) 时间，O(k) 空间；N 为节点总数",
        "code": "class Solution:\n    def mergeKLists(self, lists):\n        from heapq import heapify, heappop, heappush\n        heap = [(node.val, i, node) for i, node in enumerate(lists) if node]\n        heapify(heap)\n        dummy = tail = ListNode(0)\n        while heap:\n            _, i, node = heappop(heap)\n            if node.next:\n                heappush(heap, (node.next.val, i, node.next))\n            tail.next = node\n            tail = node\n        return dummy.next\n",
        "structure": "最小堆保存每条链当前候选头部的 (值, 链编号, 节点)。",
        "method": "多路归并",
        "steps": "所有非空链头先入堆；每轮弹出全局最小值接到尾部，把该节点的后继补入堆；直到堆空。",
        "pitfall": "值相同时用链编号打破平局。这样 Python 不需要比较两个节点对象。",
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
            "idea": "把链表按两条一组归并，重复到只剩一条。每轮遍历的节点数最多是 N，链表数每轮减半。只读原始列表里的头引用，用一份队列管理待合并项。",
            "cost": "O(k + N log(k+1)) 时间，O(k) 空间",
            "code": "class Solution:\n    def mergeKLists(self, lists):\n        from collections import deque\n        pending = deque(lists)\n        if not pending:\n            return None\n        while len(pending) > 1:\n            a, b = pending.popleft(), pending.popleft()\n            dummy = tail = ListNode()\n            while a and b:\n                if a.val > b.val:\n                    a, b = b, a\n                tail.next, a = a, a.next\n                tail = tail.next\n            tail.next = a or b\n            pending.append(dummy.next)\n        return pending[0]\n"
          }
        ]
      },
      {
        "id": 146,
        "title": "LRU 缓存",
        "slug": "lru-cache",
        "level": "MEDIUM",
        "idea": "用有序字典同时支持按键查询和调整顺序；右端是最新，满时弹出左端。",
        "cost": "每次平均 O(1) 时间，O(capacity) 空间",
        "code": "from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.data = OrderedDict()\n\n    def get(self, key):\n        if key not in self.data:\n            return -1\n        self.data.move_to_end(key)\n        return self.data[key]\n\n    def put(self, key, value):\n        self.data[key] = value\n        self.data.move_to_end(key)\n        if len(self.data) > self.capacity:\n            self.data.popitem(last=False)\n",
        "structure": "OrderedDict 同时提供哈希查找和按使用顺序排列的键。",
        "method": "最近最少使用淘汰",
        "steps": "读取到已有键、或写入键后，把它移到右端；写入后若超容量，从左端淘汰最旧项。",
        "pitfall": "覆盖已有键也应刷新位置。读取不存在的键返回 -1，不能改变顺序。",
        "plain": "实现固定容量的缓存。读取或写入会刷新使用顺序，容量不足时淘汰最久没用的键。",
        "example": {
          "input": "容量 2；put(4,40)，put(7,70)，get(4)，put(9,90)，get(7)",
          "output": "两次 get 分别得到 40、-1",
          "explanation": "读过 4 以后，4 成了最近用过的；再放 9 时该赶走 7，所以最后查不到 7。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0146.lru-cache.html",
        "variants": [
          {
            "title": "哈希表 + 手写双向链表",
            "idea": "字典让键直接找到节点；链表从头到尾按新旧排序。访问时移动节点到队首，容量超出时从队尾删除。适合面试时讲清 OrderedDict 背后的操作。",
            "cost": "每次平均 O(1) 时间，O(capacity) 空间",
            "code": "class Entry:\n    def __init__(self, key=None, value=None):\n        self.key, self.value = key, value\n        self.prev = self.next = None\n\nclass LRUCache:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.items = {}\n        self.newest, self.oldest = Entry(), Entry()\n        self.newest.next = self.oldest\n        self.oldest.prev = self.newest\n\n    def _unlink(self, node):\n        node.prev.next = node.next\n        node.next.prev = node.prev\n\n    def _insert_first(self, node):\n        node.prev, node.next = self.newest, self.newest.next\n        node.next.prev = self.newest.next = node\n\n    def get(self, key):\n        node = self.items.get(key)\n        if node is None:\n            return -1\n        self._unlink(node)\n        self._insert_first(node)\n        return node.value\n\n    def put(self, key, value):\n        node = self.items.get(key)\n        if node is None:\n            node = self.items[key] = Entry(key, value)\n        else:\n            self._unlink(node)\n            node.value = value\n        self._insert_first(node)\n        if len(self.items) > self.capacity:\n            evicted = self.oldest.prev\n            self._unlink(evicted)\n            del self.items[evicted.key]\n"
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
        "idea": "沿左链把节点压栈。弹出时访问节点，然后转去它的右子树。",
        "cost": "O(n) 时间，O(h) 空间，不计结果",
        "code": "class Solution:\n    def inorderTraversal(self, root):\n        ans, stack = [], []\n        while root or stack:\n            while root:\n                stack.append(root)\n                root = root.left\n            root = stack.pop()\n            ans.append(root.val)\n            root = root.right\n        return ans\n",
        "structure": "显式栈存还没访问、需要回到的祖先。",
        "method": "迭代中序遍历",
        "steps": "沿左链反复入栈；左边走尽就弹出并访问一个节点；然后对它的右子树做同样处理。",
        "pitfall": "只在弹栈时记录值。入栈时访问会变成另一种遍历顺序。",
        "plain": "按左子树、根节点、右子树的顺序返回二叉树节点值。",
        "example": {
          "input": "树的层序表示：[8, 3, 10, null, 5]",
          "output": "[3, 5, 8, 10]",
          "explanation": "先访问 8 的左子树：节点 3 没有左孩子，读完它再读右孩子 5。然后回到 8，最后读 10。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0094.binary-tree-inorder-traversal.html"
      },
      {
        "id": 104,
        "title": "二叉树的最大深度",
        "slug": "maximum-depth-of-binary-tree",
        "level": "EASY",
        "idea": "用栈显式记录节点和深度，孩子的深度比父节点大一。",
        "cost": "O(n) 时间，O(h) 空间",
        "code": "class Solution:\n    def maxDepth(self, root):\n        stack = [(root, 1)] if root else []\n        best = 0\n        while stack:\n            node, depth = stack.pop()\n            best = max(best, depth)\n            if node.left:\n                stack.append((node.left, depth + 1))\n            if node.right:\n                stack.append((node.right, depth + 1))\n        return best\n",
        "structure": "DFS 栈存 (节点, 深度)。",
        "method": "遍历并更新最大深度",
        "steps": "根深度为 1；每弹出一个节点更新最大值，再把两个非空孩子以深度加 1 入栈。",
        "pitfall": "题目按节点数算深度。空树没有初始节点，返回 0。",
        "plain": "求二叉树从根到最深叶子的节点数；空树深度为零。",
        "example": {
          "input": "树的层序表示：[6, 2, 9, null, 4]",
          "output": "3",
          "explanation": "最深的一条路是 6 → 2 → 4。深度数这条路上的节点数，所以是 3，不是两条边。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0104.maximum-depth-of-binary-tree.html"
      },
      {
        "id": 226,
        "title": "翻转二叉树",
        "slug": "invert-binary-tree",
        "level": "EASY",
        "idea": "整棵树翻转，可以拆成翻转左右两棵子树，再把它们换个位置。",
        "cost": "O(n) 时间，O(h) 递归栈空间；h 为树高",
        "code": "class Solution:\n    def invertTree(self, root):\n        if root is None:\n            return None\n        left = self.invertTree(root.left)\n        right = self.invertTree(root.right)\n        root.left, root.right = right, left\n        return root\n",
        "structure": "使用原树的节点引用和递归调用栈。",
        "method": "递归处理两个子树",
        "steps": "空树直接返回。对左右孩子分别递归，拿到它们的镜像后，把左镜像接到右边，把右镜像接到左边。",
        "pitfall": "要同时交换两个引用；若先覆盖一个孩子再读取它，就会把原来的子树丢掉。",
        "plain": "将二叉树变成它的镜像并返回根节点。",
        "example": {
          "input": "树的层序表示：[6, 2, 9, null, 4]",
          "output": "[6, 9, 2, null, null, 4]",
          "explanation": "根下的 2 和 9 换边；2 原本在右侧的孩子 4 也要换到 2 的左边。整棵树像照镜子。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0226.invert-binary-tree.html"
      },
      {
        "id": 101,
        "title": "对称二叉树",
        "slug": "symmetric-tree",
        "level": "EASY",
        "idea": "两棵子树互为镜像，需要根值相同，且外侧对外侧、内侧对内侧都互为镜像。",
        "cost": "O(n) 时间，O(h) 递归栈空间；h 为树高",
        "code": "class Solution:\n    def isSymmetric(self, root):\n        def mirrors(a, b):\n            if a is None or b is None:\n                return a is b\n            if a.val != b.val:\n                return False\n            return mirrors(a.left, b.right) and mirrors(a.right, b.left)\n\n        return root is None or mirrors(root.left, root.right)\n",
        "structure": "递归调用栈，每层比较一对节点引用。",
        "method": "递归比较镜像位置",
        "steps": "两个节点都空时配对成功，只空一个时失败；两节点存在则先比值，再分别递归比较外侧和内侧。",
        "pitfall": "比的是左孩子对右孩子，不是两边都按同样方向比较。",
        "plain": "检查二叉树是否关于根节点所在的中轴对称。",
        "example": {
          "input": "树的层序表示：[7, 3, 3, 1, 4, 4, 1]",
          "output": "True",
          "explanation": "左边的外侧 1 对着右边的外侧 1，左边的内侧 4 对着右边的内侧 4，位置和值都镜像。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0101.symmetric-tree.html"
      },
      {
        "id": 543,
        "title": "二叉树的直径",
        "slug": "diameter-of-binary-tree",
        "level": "EASY",
        "idea": "后序计算每个节点的高度。经过它的最长路径边数等于两棵子树的高度之和。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def diameterOfBinaryTree(self, root):\n        best, height = 0, {None: 0}\n        stack = [(root, False)] if root else []\n        while stack:\n            node, done = stack.pop()\n            if done:\n                l, r = height[node.left], height[node.right]\n                best = max(best, l + r)\n                height[node] = 1 + max(l, r)\n            else:\n                stack.append((node, True))\n                for child in (node.left, node.right):\n                    if child:\n                        stack.append((child, False))\n        return best\n",
        "structure": "显式后序栈和高度表，空子树高度为 0。",
        "method": "树形动态规划求直径",
        "steps": "先处理孩子；到节点第二次出栈时，读取左右高度，以两者之和更新直径，再保存 1+较大高度。",
        "pitfall": "直径不一定经过根。高度表按节点数存子树高度，两侧相加恰是路径边数。",
        "plain": "在树上任选两个节点，沿着连线走过去，不能经过同一个节点两次。问最长的一趟要走几条边。起终点都可以不在根上。",
        "example": {
          "input": "树的层序表示：[6, 2, null, 1, 5, 0, null, null, 8]",
          "output": "4",
          "explanation": "最长的一条路是 0 → 1 → 2 → 5 → 8，一共走四条边。这条路没有经过根 6。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0543.diameter-of-binary-tree.html"
      },
      {
        "id": 102,
        "title": "二叉树的层序遍历",
        "slug": "binary-tree-level-order-traversal",
        "level": "MEDIUM",
        "idea": "队列中每轮开头的长度就是这一层的节点数；处理固定数量后再开始下一层。",
        "cost": "O(n) 时间，O(w) 空间，不计结果；w 为最大层宽",
        "code": "class Solution:\n    def levelOrder(self, root):\n        from collections import deque\n        q = deque([root] if root else [])\n        ans = []\n        while q:\n            row = []\n            for _ in range(len(q)):\n                node = q.popleft()\n                row.append(node.val)\n                if node.left:\n                    q.append(node.left)\n                if node.right:\n                    q.append(node.right)\n            ans.append(row)\n        return ans\n",
        "structure": "双端队列存待访问节点。",
        "method": "广度优先搜索逐层分组",
        "steps": "每轮先固定队列长度，这就是当前层的节点数。弹出这些节点，收集值并把孩子从左到右入队。",
        "pitfall": "不要边入队边用不断变化的队列长度当作当前层的上限。",
        "plain": "从根开始逐层返回节点值，同层按从左到右排列。",
        "example": {
          "input": "树的层序表示：[8, 4, 9, 2, null, null, 7]",
          "output": "[[8], [4, 9], [2, 7]]",
          "explanation": "把每一层单独装成一个列表，同层从左到右。不存在的孩子不写进结果。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0102.binary-tree-level-order-traversal.html"
      },
      {
        "id": 108,
        "title": "将有序数组转换为二叉搜索树",
        "slug": "convert-sorted-array-to-binary-search-tree",
        "level": "EASY",
        "idea": "取中点为根，把左右半段递归建成左右子树。用下标避免复制切片。",
        "cost": "O(n) 时间，O(log n) 栈空间，不计新树",
        "code": "class Solution:\n    def sortedArrayToBST(self, nums):\n        def build(l, r):\n            if l >= r:\n                return None\n            m = (l + r) // 2\n            return TreeNode(nums[m], build(l, m), build(m + 1, r))\n        return build(0, len(nums))\n",
        "structure": "有序数组和递归使用的半开下标区间 [l,r)。",
        "method": "找中点分治构建平衡树",
        "steps": "以中点值建根；左半构建左子树，右半构建右子树；遇到空区间返回 None。",
        "pitfall": "右半从 m+1 开始，不能把中点再传进去。按下标切分可避免复制数组。",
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
            "idea": "队列每项存一个待建节点及它负责的半开区间。取中点填当前节点，再为非空左右区间建孩子并入队。适合对照递归怎样改写为队列。",
            "cost": "O(n) 时间，O(n) 额外空间",
            "code": "class Solution:\n    def sortedArrayToBST(self, nums):\n        from collections import deque\n        if not nums:\n            return None\n        root = TreeNode(0)\n        pending = deque([(root, 0, len(nums))])\n        while pending:\n            node, lo, hi = pending.popleft()\n            mid = (lo + hi) // 2\n            node.val = nums[mid]\n            if lo < mid:\n                node.left = TreeNode(0)\n                pending.append((node.left, lo, mid))\n            if mid + 1 < hi:\n                node.right = TreeNode(0)\n                pending.append((node.right, mid + 1, hi))\n        return root\n"
          },
          {
            "title": "递归切片：直接传左右子数组",
            "idea": "取中点当根，把左半和右半的切片交给同一个函数。写法紧凑，切片复制比下标版本多。",
            "cost": "O(n log(n+1)) 时间，O(n) 额外空间，不计新树",
            "code": "class Solution:\n    def sortedArrayToBST(self, nums):\n        if not nums:\n            return None\n        mid = len(nums) // 2\n        return TreeNode(nums[mid],\n                        self.sortedArrayToBST(nums[:mid]),\n                        self.sortedArrayToBST(nums[mid + 1:]))\n"
          }
        ]
      },
      {
        "id": 98,
        "title": "验证二叉搜索树",
        "slug": "validate-binary-search-tree",
        "level": "MEDIUM",
        "idea": "合法搜索树的中序序列必须严格递增。用栈中序遍历，比较当前值与上一个值。",
        "cost": "O(n) 时间，O(h) 空间",
        "code": "class Solution:\n    def isValidBST(self, root):\n        stack, last = [], float('-inf')\n        while stack or root:\n            while root:\n                stack.append(root)\n                root = root.left\n            root = stack.pop()\n            if root.val <= last:\n                return False\n            last = root.val\n            root = root.right\n        return True\n",
        "structure": "中序栈和一个记录上个访问值的变量。",
        "method": "转化为严格递增序列检查",
        "steps": "做中序遍历，每弹出一个节点，就检查它的值是否严格大于上一个；若不满足立刻返回 False。",
        "pitfall": "只比较父子关系不够，右子树深处也可能比根小；重复值也使这题的 BST 不合法。",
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
            "idea": "用栈中序遍历，把访问值收集到列表，再检查每一对相邻值是否严格递增。适合理解判定原理；主解法可直接比较而无需列表。",
            "cost": "O(n) 时间，O(n) 空间",
            "code": "class Solution:\n    def isValidBST(self, root):\n        ordered, stack = [], []\n        while root or stack:\n            while root:\n                stack.append(root)\n                root = root.left\n            node = stack.pop()\n            ordered.append(node.val)\n            root = node.right\n        return all(ordered[i-1] < ordered[i] for i in range(1, len(ordered)))\n"
          },
          {
            "title": "递归中序：只记前一个值",
            "idea": "先走左子树，再与上次访问的值比较，最后走右子树。一旦不递增立即返回。逻辑短，树极深时应选迭代版以免超过 Python 递归限制。",
            "cost": "O(n) 时间，O(h) 递归栈空间",
            "code": "class Solution:\n    def isValidBST(self, root):\n        previous = float('-inf')\n\n        def valid(node):\n            nonlocal previous\n            if not node:\n                return True\n            if not valid(node.left) or node.val <= previous:\n                return False\n            previous = node.val\n            return valid(node.right)\n\n        return valid(root)\n"
          }
        ]
      },
      {
        "id": 230,
        "title": "二叉搜索树中第 K 小的元素",
        "slug": "kth-smallest-element-in-a-bst",
        "level": "MEDIUM",
        "idea": "中序遍历按升序产生节点；弹出一个节点就把 k 减一，减到零时返回。",
        "cost": "O(h+k) 时间，O(h) 空间",
        "code": "class Solution:\n    def kthSmallest(self, root, k):\n        stack = []\n        while stack or root:\n            while root:\n                stack.append(root)\n                root = root.left\n            root = stack.pop()\n            k -= 1\n            if k == 0:\n                return root.val\n            root = root.right\n",
        "structure": "中序遍历栈和剩余排名 k。",
        "method": "按搜索树有序性提早停止",
        "steps": "沿左链入栈；每弹出一个节点就让 k 减一；k 为 0 时返回该节点，不再遍历后续部分。",
        "pitfall": "排名从 1 开始。只在访问节点时减 k，沿左边入栈时不能减。",
        "plain": "求二叉搜索树中按升序排列的第 k 个节点值。",
        "example": {
          "input": "树的层序表示：[8, 3, 12, 1, 5]；k = 4",
          "output": "8",
          "explanation": "树里的值从小到大是 1、3、5、8、12。第 4 小就是 8，k 从 1 开始数。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0230.kth-smallest-element-in-a-bst.html"
      },
      {
        "id": 199,
        "title": "二叉树的右视图",
        "slug": "binary-tree-right-side-view",
        "level": "MEDIUM",
        "idea": "逐层从左到右遍历。每轮处理完后，刚处理的最后一个节点就是该层最靠右的节点。",
        "cost": "O(n) 时间，O(w) 空间，不计结果",
        "code": "class Solution:\n    def rightSideView(self, root):\n        from collections import deque\n        q = deque([root] if root else [])\n        ans = []\n        while q:\n            for _ in range(len(q)):\n                node = q.popleft()\n                if node.left:\n                    q.append(node.left)\n                if node.right:\n                    q.append(node.right)\n            ans.append(node.val)\n        return ans\n",
        "structure": "按层保存节点的双端队列。",
        "method": "层序遍历取最右节点",
        "steps": "每层都按左到右顺序弹出，按同样顺序加入下一层的孩子；一层结束时记录最后弹出的节点。",
        "pitfall": "不能只沿 right 指针走。如果右子树较浅，更深处的左子树也可能从右边看到。",
        "plain": "返回从二叉树右边能看到的节点，按从上到下排列。",
        "example": {
          "input": "树的层序表示：[8, 3, 9, null, 5]",
          "output": "[8, 9, 5]",
          "explanation": "从右边看，第二层只能看见 9；第三层虽然来自左子树，但只有一个 5，所以也看得见。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0199.binary-tree-right-side-view.html"
      },
      {
        "id": 114,
        "title": "二叉树展开为链表",
        "slug": "flatten-binary-tree-to-linked-list",
        "level": "MEDIUM",
        "idea": "若有左子树，把原右子树接到左子树的最右端，再把左子树移到右边。接着沿右链继续。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def flatten(self, root):\n        while root:\n            if root.left:\n                tail = root.left\n                while tail.right:\n                    tail = tail.right\n                tail.right = root.right\n                root.right, root.left = root.left, None\n            root = root.right\n",
        "structure": "使用原树的左右引用，额外只跟踪当前节点和左子树最右端。",
        "method": "沿右链就地重排为先序",
        "steps": "有左子树时，先把原右子树接到左子树右链末端，再把左子树移到右边并清空左指针；继续处理新右孩子。",
        "pitfall": "先接回原右子树再覆盖右指针，否则会丢节点。每个节点最终只能有右指针。",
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
            "idea": "反向处理先序顺序，记住已展开链的头。每遇到一个节点就清空左指针、把右指针接到已建部分，再更新链头。极深的树使用迭代主解。",
            "cost": "O(n) 时间，O(h) 递归栈空间",
            "code": "class Solution:\n    def flatten(self, root):\n        following = None\n\n        def visit(node):\n            nonlocal following\n            if not node:\n                return\n            visit(node.right)\n            visit(node.left)\n            node.left = None\n            node.right = following\n            following = node\n\n        visit(root)\n"
          }
        ]
      },
      {
        "id": 105,
        "title": "从前序与中序遍历序列构造二叉树",
        "slug": "construct-binary-tree-from-preorder-and-inorder-traversal",
        "level": "MEDIUM",
        "idea": "先序决定新节点，栈顶若等于下一个中序值，说明其左侧已处理，应出栈。连续出栈后接到最后出栈节点的右边；否则接到栈顶的左边。",
        "cost": "O(n) 时间，O(h) 空间，不计新树",
        "code": "class Solution:\n    def buildTree(self, preorder, inorder):\n        if not preorder:\n            return None\n        root = TreeNode(preorder[0])\n        stack, j = [root], 0\n        for i in range(1, len(preorder)):\n            child = TreeNode(preorder[i])\n            parent = stack[-1]\n            if parent.val != inorder[j]:\n                parent.left = child\n            else:\n                while stack and stack[-1].val == inorder[j]:\n                    parent = stack.pop()\n                    j += 1\n                parent.right = child\n            stack.append(child)\n        return root\n",
        "structure": "先序、中序数组，另用栈存尚未匹配中序的路径节点。",
        "method": "用两种遍历顺序推断左右接法",
        "steps": "先序的下一项就是新节点。栈顶未到中序当前值时，把新节点接到它的左侧；否则按中序连续出栈，再接到最后弹出节点的右侧。",
        "pitfall": "题设的值互不相同，才能用值识别节点。中序指针只在对应节点出栈时前进。",
        "plain": "给定不含重复值的先序和中序遍历结果，还原二叉树。",
        "example": {
          "input": "preorder = [8, 3, 5, 10]；inorder = [3, 5, 8, 10]",
          "output": "树的层序表示：[8, 3, 10, null, 5]",
          "explanation": "先序先给出根 8；中序里 8 左边的 3、5 属于左子树，10 在右边。继续还原左子树，5 是 3 的右孩子。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0105.construct-binary-tree-from-preorder-and-inorder-traversal.html"
      },
      {
        "id": 437,
        "title": "路径总和 III",
        "slug": "path-sum-iii",
        "level": "MEDIUM",
        "idea": "沿当前祖先链维护前缀和频次；进入时匹配 s−target，离开时撤销当前前缀，防止不同分支混用。",
        "cost": "平均 O(n) 时间，O(h) 空间",
        "code": "class Solution:\n    def pathSum(self, root, targetSum):\n        freq, count = {0: 1}, 0\n        stack = [(root, 0, False)] if root else []\n        while stack:\n            node, s, done = stack.pop()\n            if done:\n                freq[s] -= 1\n                if freq[s] == 0:\n                    del freq[s]\n            else:\n                s += node.val\n                count += freq.get(s - targetSum, 0)\n                freq[s] = freq.get(s, 0) + 1\n                stack.append((node, s, True))\n                for child in (node.left, node.right):\n                    if child:\n                        stack.append((child, s, False))\n        return count\n",
        "structure": "前缀和频次表，加显式 DFS 栈区分进入和退出。",
        "method": "在同一条根到节点路径上做前缀和计数",
        "steps": "进入节点时计算新前缀 s，累加历史 s−target 的次数，再把 s 加入表；处理完子树后撤销本节点前缀。",
        "pitfall": "不能让左分支的前缀留给右分支使用。初始的 0 前缀负责统计恰好从根开始的路径。",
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
            "idea": "遍历每个节点作为起点，再从该节点向下累加路径和。负数和零意味着达到目标后还要继续。方法直观，但树很深时耗时，提交优先选前缀和。",
            "cost": "O(n²) 最坏时间，O(h) 空间；h 为树高",
            "code": "class Solution:\n    def pathSum(self, root, targetSum):\n        answer = 0\n        starts = [root] if root else []\n        while starts:\n            start = starts.pop()\n            for child in (start.left, start.right):\n                if child:\n                    starts.append(child)\n            pending = [(start, 0)]\n            while pending:\n                node, before = pending.pop()\n                total = before + node.val\n                answer += total == targetSum\n                for child in (node.left, node.right):\n                    if child:\n                        pending.append((child, total))\n        return answer\n"
          }
        ]
      },
      {
        "id": 236,
        "title": "二叉树的最近公共祖先",
        "slug": "lowest-common-ancestor-of-a-binary-tree",
        "level": "MEDIUM",
        "idea": "遍历时保存父指针。从 p 向上记录祖先，再从 q 向上走到第一个已记录节点。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def lowestCommonAncestor(self, root, p, q):\n        parent, stack = {root: None}, [root]\n        while p not in parent or q not in parent:\n            node = stack.pop()\n            for child in (node.left, node.right):\n                if child:\n                    parent[child] = node\n                    stack.append(child)\n        ancestors = set()\n        while p:\n            ancestors.add(p)\n            p = parent[p]\n        while q not in ancestors:\n            q = parent[q]\n        return q\n",
        "structure": "父节点映射、遍历栈和 p 的祖先集合。",
        "method": "把树题化为两条向上链的第一次交会",
        "steps": "先遍历到 p、q 都有父指针；从 p 向上将祖先记入集合；从 q 向上走，第一个落在集合中的节点就是答案。",
        "pitfall": "把 p 自身也放进集合，才能处理 p 恰好是 q 祖先的情况。",
        "plain": "找出给定两个节点的最近公共祖先，节点可以是它自己的祖先。",
        "example": {
          "input": "树的层序表示：[8, 3, 12, 1, 5]；p 是节点 1，q 是节点 5",
          "output": "值为 3 的节点",
          "explanation": "从 1、5 分别往上找，最先共有的祖先是 3。8 也是祖先，但没 3 近。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0236.lowest-common-ancestor-of-a-binary-tree.html",
        "variants": [
          {
            "title": "后序递归：在两个分支找到目标",
            "idea": "空节点或正好遇到 p、q 时直接返回。左右各返回一个非空节点，说明当前节点是分叉点；只有一侧返回时把它向上传。深树建议用主解法。",
            "cost": "O(n) 时间，O(h) 递归栈空间",
            "code": "class Solution:\n    def lowestCommonAncestor(self, root, p, q):\n        if root is None or root is p or root is q:\n            return root\n        left = self.lowestCommonAncestor(root.left, p, q)\n        right = self.lowestCommonAncestor(root.right, p, q)\n        return root if left and right else (left or right)\n"
          }
        ]
      },
      {
        "id": 124,
        "title": "二叉树中的最大路径和",
        "slug": "binary-tree-maximum-path-sum",
        "level": "HARD",
        "idea": "后序计算每个节点能向父节点贡献的单边最大和。全局答案可以同时取左右正贡献，但上传时只能选一边。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def maxPathSum(self, root):\n        best, gain = float('-inf'), {None: 0}\n        stack = [(root, False)]\n        while stack:\n            node, done = stack.pop()\n            if done:\n                l, r = max(0, gain[node.left]), max(0, gain[node.right])\n                best = max(best, node.val + l + r)\n                gain[node] = node.val + max(l, r)\n            else:\n                stack.append((node, True))\n                for child in (node.left, node.right):\n                    if child:\n                        stack.append((child, False))\n        return best\n",
        "structure": "显式后序栈与单边贡献表，另存全局最大值。",
        "method": "树形动态规划：分开计算局部路径与上传贡献",
        "steps": "读取左右孩子的单边贡献，负值舍弃；左右两侧都可与当前值组成完整路径，更新答案；上传给父节点时只能接较优一侧。",
        "pitfall": "如果把两边同时上传，路径会分叉。答案初始为负无穷，以处理整树全负。",
        "plain": "求二叉树中任意非空简单路径的最大节点值和。",
        "example": {
          "input": "树的层序表示：[-5, 8, 2, 4, 7]",
          "output": "19",
          "explanation": "走 4 → 8 → 7，总和 19。允许从一个孩子往上到公共祖先再往下，但不能重复经过节点，也无需走根。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0124.binary-tree-maximum-path-sum.html"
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
        "idea": "每遇到未访问的陆地，就发现一座新岛。用栈把相连陆地全部标记，防止重复计数；本实现修改原网格。",
        "cost": "O(mn) 时间，O(mn) 空间",
        "code": "class Solution:\n    def numIslands(self, grid):\n        m, n = len(grid), len(grid[0])\n        count = 0\n        for i in range(m):\n            for j in range(n):\n                if grid[i][j] != '1':\n                    continue\n                count += 1\n                grid[i][j] = '0'\n                stack = [(i, j)]\n                while stack:\n                    r, c = stack.pop()\n                    for x, y in ((r-1,c),(r+1,c),(r,c-1),(r,c+1)):\n                        if 0 <= x < m and 0 <= y < n and grid[x][y] == '1':\n                            grid[x][y] = '0'\n                            stack.append((x, y))\n        return count\n",
        "structure": "二维网格兼作访问标记，显式栈保存待扩展的陆地坐标。",
        "method": "深度优先遍历每个连通块",
        "steps": "扫到一块未访问陆地就给答案加一；把这块陆地变成水后入栈，再逐个检查上下左右，把新陆地同样标记并入栈。",
        "pitfall": "入栈时标记可防止重复入栈。对角不连通；本实现会修改输入。",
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
            "idea": "每扫到未访问陆地，就计一座岛并用队列把连通的陆地全部标记。入队时就标记，避免同一个格子被多个邻居反复加入。会修改网格。",
            "cost": "O(mn) 时间，O(mn) 空间",
            "code": "class Solution:\n    def numIslands(self, grid):\n        from collections import deque\n        m, n = len(grid), len(grid[0])\n        islands = 0\n        for r in range(m):\n            for c in range(n):\n                if grid[r][c] != '1':\n                    continue\n                islands += 1\n                grid[r][c] = '0'\n                queue = deque([(r, c)])\n                while queue:\n                    i, j = queue.popleft()\n                    for a, b in ((i+1,j), (i-1,j), (i,j+1), (i,j-1)):\n                        if 0 <= a < m and 0 <= b < n and grid[a][b] == '1':\n                            grid[a][b] = '0'\n                            queue.append((a, b))\n        return islands\n"
          }
        ]
      },
      {
        "id": 994,
        "title": "腐烂的橘子",
        "slug": "rotting-oranges",
        "level": "MEDIUM",
        "idea": "所有腐烂橘子同时入队做广度优先搜索。每层经过一分钟，在入队时标记并减少新鲜计数。",
        "cost": "O(mn) 时间，O(mn) 空间",
        "code": "class Solution:\n    def orangesRotting(self, grid):\n        from collections import deque\n        m, n = len(grid), len(grid[0])\n        q, fresh = deque(), 0\n        for i in range(m):\n            for j in range(n):\n                if grid[i][j] == 2:\n                    q.append((i, j))\n                elif grid[i][j] == 1:\n                    fresh += 1\n        minutes = 0\n        while q and fresh:\n            minutes += 1\n            for _ in range(len(q)):\n                r, c = q.popleft()\n                for x, y in ((r-1,c),(r+1,c),(r,c-1),(r,c+1)):\n                    if 0 <= x < m and 0 <= y < n and grid[x][y] == 1:\n                        grid[x][y] = 2\n                        fresh -= 1\n                        q.append((x, y))\n        return minutes if fresh == 0 else -1\n",
        "structure": "双端队列记录腐烂源，fresh 记录还剩多少新鲜橘子。",
        "method": "多源、按分钟的广度优先搜索",
        "steps": "让初始所有烂橘子同时入队；每轮只处理队列开始时已有的橘子。新感染者立刻标记，下一轮才继续传播。",
        "pitfall": "不是从每个源各做一次搜索。没有新鲜橘子直接是 0；传播停下仍剩新鲜橘子则返回 -1。",
        "plain": "腐烂橘子每分钟感染相邻的新鲜橘子，求全部腐烂所需时间；无法全部感染返回 −1。",
        "example": {
          "input": "grid = [[2,1,0], [0,1,1]]",
          "output": "3",
          "explanation": "左上的 2 已经烂了。第 1 分钟烂掉右一格，第 2 分钟传到下一行，第 3 分钟传到右下角。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0994.rotting-oranges.html"
      },
      {
        "id": 207,
        "title": "课程表",
        "slug": "course-schedule",
        "level": "MEDIUM",
        "idea": "从入度为零的课开始，每修完一门就解除它对后续课的限制。如果仍剩课程，说明存在环。",
        "cost": "O(V+E) 时间，O(V+E) 空间",
        "code": "class Solution:\n    def canFinish(self, numCourses, prerequisites):\n        from collections import deque\n        graph = [[] for _ in range(numCourses)]\n        degree = [0] * numCourses\n        for course, pre in prerequisites:\n            graph[pre].append(course)\n            degree[course] += 1\n        q = deque(i for i, d in enumerate(degree) if d == 0)\n        done = 0\n        while q:\n            pre = q.popleft()\n            done += 1\n            for course in graph[pre]:\n                degree[course] -= 1\n                if degree[course] == 0:\n                    q.append(course)\n        return done == numCourses\n",
        "structure": "邻接表存先修课到后续课的边，入度数组加队列跟踪可立即修的课。",
        "method": "Kahn 拓扑排序",
        "steps": "起初加入所有入度为零的课。每弹出一门，给所有后续课程的入度减一，刚减到零就入队。",
        "pitfall": "边的方向是先修课→后续课。最后处理的数量不足总数意味着还有环。",
        "plain": "课程间存在先修关系，判断是否能修完所有课程。",
        "example": {
          "input": "numCourses = 3；prerequisites = [[1,0], [2,1], [0,2]]",
          "output": "False",
          "explanation": "[1,0] 表示 1 要等 0；按这三条规则，0 又等 2、2 等 1，谁也不能最先修。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0207.course-schedule.html"
      },
      {
        "id": 208,
        "title": "实现 Trie (前缀树)",
        "slug": "implement-trie-prefix-tree",
        "level": "MEDIUM",
        "idea": "每层字典代表当前前缀的后续字符。完整单词额外标记结束；只查前缀时无需结束标记。",
        "cost": "每次 O(k) 时间；总空间至多 O(插入字符总数)",
        "code": "class Trie:\n    def __init__(self):\n        self.root = {}\n\n    def insert(self, word):\n        node = self.root\n        for c in word:\n            node = node.setdefault(c, {})\n        node[None] = True\n\n    def _find(self, text):\n        node = self.root\n        for c in text:\n            if c not in node:\n                return None\n            node = node[c]\n        return node\n\n    def search(self, word):\n        node = self._find(word)\n        return node is not None and None in node\n\n    def startsWith(self, prefix):\n        return self._find(prefix) is not None\n",
        "structure": "嵌套字典表示 Trie；字典键是边上的字符，None 键标记词尾。",
        "method": "复用公共前缀",
        "steps": "插入时逐字符沿已有边走或建新字典；查询时沿同一条路径尝试走到末尾，完整单词还要检查词尾标记。",
        "pitfall": "插入 apple 后，app 作为前缀存在，但不一定是完整单词。区分空字典和没有找到节点。",
        "plain": "实现前缀树，支持插入字符串、查询完整单词和查询前缀。",
        "example": {
          "input": "insert(\"boat\")；search(\"bo\")；startsWith(\"bo\")；insert(\"bo\")；search(\"bo\")",
          "output": "三次查询依次为 False、True、True",
          "explanation": "插入 boat 后，bo 只是开头，还没单独存为一个词；把 bo 也插入后，完整词查询才成功。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0208.implement-trie-prefix-tree.html"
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
        "idea": "递归固定当前位置：把每个剩余候选交换到当前位置，完成递归后交换回来。",
        "cost": "O(n·n!) 时间，O(n) 栈空间，不计结果",
        "code": "class Solution:\n    def permute(self, nums):\n        ans = []\n        def dfs(i):\n            if i == len(nums):\n                ans.append(nums[:])\n                return\n            for j in range(i, len(nums)):\n                nums[i], nums[j] = nums[j], nums[i]\n                dfs(i + 1)\n                nums[i], nums[j] = nums[j], nums[i]\n        dfs(0)\n        return ans\n",
        "structure": "原数组用于保存当前排列，递归栈管理层级，列表收集副本。",
        "method": "交换式回溯",
        "steps": "递归到 i 时前 i 项已固定。将每个 j≥i 与 i 交换，递归处理剩余位置，回来后撤销交换。",
        "pitfall": "记录时必须复制数组，否则所有结果会引用同一份数组。回溯后恢复才能枚举其他分支。",
        "plain": "返回数组中互不相同的数字的所有全排列。",
        "example": {
          "input": "nums = [4, 8, 2]",
          "output": "[[4,8,2], [4,2,8], [8,4,2], [8,2,4], [2,4,8], [2,8,4]]",
          "explanation": "三个数每个都要用且只能用一次。开头有三种选法，每种开头还有两种排列。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0046.permutations.html"
      },
      {
        "id": 78,
        "title": "子集",
        "slug": "subsets",
        "level": "MEDIUM",
        "idea": "初始只有空集。每读到一个新元素，给已有的每个子集添加该元素，就生成所有包含它的新子集。",
        "cost": "O(n·2ⁿ) 时间和结果空间",
        "code": "class Solution:\n    def subsets(self, nums):\n        ans = [[]]\n        for x in nums:\n            for i in range(len(ans)):\n                ans.append(ans[i] + [x])\n        return ans\n",
        "structure": "子集列表始于 [[]]，每项是一条独立列表。",
        "method": "逐元素倍增",
        "steps": "读到 x 时，旧子集代表不选 x；遍历这一轮开始时的子集数量，为每项追加一个包含 x 的新子集。",
        "pitfall": "每轮只处理原来已有的项，不能继续遍历刚追加的项。空集也必须保留。",
        "plain": "返回互不相同元素组成的数组的所有子集，包括空集。",
        "example": {
          "input": "nums = [4, 8]",
          "output": "[[], [4], [8], [4,8]]",
          "explanation": "对每个数都可以选或不选：全不选、只选其一、两个都选。把 [8,4] 调换顺序不算另一个子集。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0078.subsets.html"
      },
      {
        "id": 17,
        "title": "电话号码的字母组合",
        "slug": "letter-combinations-of-a-phone-number",
        "level": "MEDIUM",
        "idea": "每处理一个数字，把它对应的每个字母接到已有组合结尾。",
        "cost": "O(k·4ᵏ) 时间及最坏空间；k 为数字串长度",
        "code": "class Solution:\n    def letterCombinations(self, digits):\n        if not digits:\n            return []\n        keys = ('abc','def','ghi','jkl','mno','pqrs','tuv','wxyz')\n        ans = ['']\n        for d in digits:\n            ans = [s + c for s in ans for c in keys[int(d) - 2]]\n        return ans\n",
        "structure": "数字到字母的映射元组，以及当前所有组合的列表。",
        "method": "逐层扩展笛卡尔积",
        "steps": "先用空串作为扩展起点；每读一个数字，把对应字母分别拼到现有各组合后，再进入下一位。",
        "pitfall": "7 和 9 对应四个字母。输入为空单独返回空列表，而不是只含空串的列表。",
        "plain": "给定由 2 到 9 组成的数字串，返回电话按键对应字母的所有组合；空串返回空列表。",
        "example": {
          "input": "digits = \"24\"",
          "output": "[\"ag\",\"ah\",\"ai\",\"bg\",\"bh\",\"bi\",\"cg\",\"ch\",\"ci\"]",
          "explanation": "电话键 2 选 a、b、c 之一，键 4 再选 g、h、i 之一。每个结果按数字顺序取两个字母。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0017.letter-combinations-of-a-phone-number.html",
        "variants": [
          {
            "title": "回溯：逐位选一个字母",
            "idea": "路径列表一层放一个字母；到最后一位后拼成结果。返回时弹出字母，再尝试当前键的下一种选择。",
            "cost": "O(k·4ᵏ) 时间，O(k) 额外空间，不计结果",
            "code": "class Solution:\n    def letterCombinations(self, digits):\n        keys = ('abc','def','ghi','jkl','mno','pqrs','tuv','wxyz')\n        if not digits:\n            return []\n        path, ans = [], []\n\n        def visit(i):\n            if i == len(digits):\n                ans.append(''.join(path))\n                return\n            for char in keys[int(digits[i]) - 2]:\n                path.append(char)\n                visit(i + 1)\n                path.pop()\n\n        visit(0)\n        return ans\n"
          }
        ]
      },
      {
        "id": 39,
        "title": "组合总和",
        "slug": "combination-sum",
        "level": "MEDIUM",
        "idea": "排序后按不降的候选下标选择；递归保留当前下标以允许重复。若候选超过剩余目标，后续都可跳过。",
        "cost": "搜索结点数乘以候选遍历与输出开销；递归深度至多 target/min(candidates)",
        "code": "class Solution:\n    def combinationSum(self, candidates, target):\n        nums = sorted(candidates)\n        path, ans = [], []\n        def dfs(start, left):\n            if left == 0:\n                ans.append(path[:])\n                return\n            for i in range(start, len(nums)):\n                if nums[i] > left:\n                    break\n                path.append(nums[i])\n                dfs(i, left - nums[i])\n                path.pop()\n        dfs(0, target)\n        return ans\n",
        "structure": "排序候选数组、记录当前组合的列表和递归栈。",
        "method": "有序枚举加剪枝",
        "steps": "递归状态为起始下标和剩余目标。尝试一个候选后，从同一下标继续，允许复用；若候选比剩余目标大，后续更大的也跳过。",
        "pitfall": "每条路径下标不降，因此 [2,2,3] 不会和 [3,2,2] 重复。命中时复制路径。",
        "plain": "从不重复的正整数候选中选若干数凑成目标，每个数可用多次，返回不重复组合。",
        "example": {
          "input": "candidates = [2, 4, 5]；target = 8",
          "output": "[[2,2,2,2], [2,2,4], [4,4]]",
          "explanation": "可以重复拿同一个数。2+2+4 和 4+2+2 算同一组；5 虽然没超 8，但剩下 3 凑不出。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0039.combination-sum.html"
      },
      {
        "id": 22,
        "title": "括号生成",
        "slug": "generate-parentheses",
        "level": "MEDIUM",
        "idea": "左括号未用完就能添加；只有已放的右括号少于左括号时才能加右括号。",
        "cost": "O(n·Cₙ) 时间，O(n) 空间，不计结果；Cₙ 是第 n 个卡特兰数",
        "code": "class Solution:\n    def generateParenthesis(self, n):\n        ans, path = [], []\n        def dfs(l, r):\n            if r == n:\n                ans.append(''.join(path))\n                return\n            if l < n:\n                path.append('(')\n                dfs(l + 1, r)\n                path.pop()\n            if r < l:\n                path.append(')')\n                dfs(l, r + 1)\n                path.pop()\n        dfs(0, 0)\n        return ans\n",
        "structure": "路径列表暂存括号，两个计数跟踪左右括号。",
        "method": "按合法前缀回溯",
        "steps": "左括号少于 n 时可放左括号；右括号少于左括号时可放右括号。右括号用满后记录结果。",
        "pitfall": "不能只比较最终数量，任何前缀都必须满足右括号不超过左括号。每次递归返回后撤销选择。",
        "plain": "生成由 n 对括号构成的所有合法字符串。",
        "example": {
          "input": "n = 2",
          "output": "[\"(())\", \"()()\"]",
          "explanation": "两对括号既能一层套一层，也能并排放。)(() 虽然左右数量相同，但最开始的右括号找不到配对对象。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0022.generate-parentheses.html"
      },
      {
        "id": 79,
        "title": "单词搜索",
        "slug": "word-search",
        "level": "MEDIUM",
        "idea": "从匹配首字母的位置出发。搜索时暂时标记当前格，返回前恢复，供其他路线使用。",
        "cost": "O(mn·4·3^(L−1)) 时间，O(L) 空间",
        "code": "class Solution:\n    def exist(self, board, word):\n        m, n = len(board), len(board[0])\n        def dfs(i, j, k):\n            if not (0 <= i < m and 0 <= j < n) or board[i][j] != word[k]:\n                return False\n            if k == len(word) - 1:\n                return True\n            old = board[i][j]\n            board[i][j] = None\n            found = (dfs(i+1,j,k+1) or dfs(i-1,j,k+1)\n                     or dfs(i,j+1,k+1) or dfs(i,j-1,k+1))\n            board[i][j] = old\n            return found\n        return any(dfs(i, j, 0) for i in range(m) for j in range(n))\n",
        "structure": "原板临时标记当前路径上的访问格，递归栈保存走法。",
        "method": "从每个起点做带约束的 DFS",
        "steps": "先检查坐标和当前字母；若不是最后一字，就暂时遮住当前格、尝试四邻，最后恢复原字母。",
        "pitfall": "即使一个分支找到了答案，也必须先还原当前格再返回。格子只对当前路径禁用。",
        "plain": "判断网格能否沿上下左右相邻格拼出给定单词，同一格不能重复使用。",
        "example": {
          "input": "board = [[\"A\",\"B\"], [\"D\",\"C\"]]；word = \"ABCA\"",
          "output": "False",
          "explanation": "可以从 A 向右读 B，再向下读 C；但最后一个 A 无法从 C 走到。不能斜走，也不能回头重复用最初那格的 A。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0079.word-search.html"
      },
      {
        "id": 131,
        "title": "分割回文串",
        "slug": "palindrome-partitioning",
        "level": "MEDIUM",
        "idea": "先预计算每段是否为回文；从当前位置枚举结束点，只对回文段继续递归。",
        "cost": "最坏 O(n·2ⁿ) 时间，O(n²) 额外空间，不计结果",
        "code": "class Solution:\n    def partition(self, s):\n        n = len(s)\n        pal = [[False] * n for _ in range(n)]\n        for i in reversed(range(n)):\n            for j in range(i, n):\n                pal[i][j] = s[i] == s[j] and (j - i < 2 or pal[i+1][j-1])\n        ans, path = [], []\n        def dfs(i):\n            if i == n:\n                ans.append(path[:])\n                return\n            for j in range(i, n):\n                if pal[i][j]:\n                    path.append(s[i:j+1])\n                    dfs(j + 1)\n                    path.pop()\n        dfs(0)\n        return ans\n",
        "structure": "二维布尔表记区间是否回文，路径列表记已切出的片段。",
        "method": "先动态规划预处理，再回溯切分",
        "steps": "从右到左填起点：首尾相同且内部回文时，该区间回文。回溯时从当前位置试所有回文终点，然后处理剩余后缀。",
        "pitfall": "长度 1、2 是边界，不必再查内部区间。到达字符串末尾才能收集一套完整切法。",
        "plain": "枚举把字符串切成若干非空回文连续片段的所有方案。",
        "example": {
          "input": "s = \"noon\"",
          "output": "[[\"n\",\"o\",\"o\",\"n\"], [\"n\",\"oo\",\"n\"], [\"noon\"]]",
          "explanation": "每一刀都切出连续片段，而且每段倒着读都一样。整串不切也是合法的一种。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0131.palindrome-partitioning.html",
        "variants": [
          {
            "title": "回溯：现场检查回文",
            "idea": "依次截取当前位置开头的候选，用反转判断是否回文；通过后才递归切后缀。代码短，省去预计算表，但会反复检查相同片段。",
            "cost": "O(n²·2ⁿ) 时间上界，O(n) 额外空间，不计结果",
            "code": "class Solution:\n    def partition(self, s):\n        path, ans = [], []\n\n        def visit(start):\n            if start == len(s):\n                ans.append(path[:])\n                return\n            for end in range(start + 1, len(s) + 1):\n                piece = s[start:end]\n                if piece == piece[::-1]:\n                    path.append(piece)\n                    visit(end)\n                    path.pop()\n\n        visit(0)\n        return ans\n"
          }
        ]
      },
      {
        "id": 51,
        "title": "N 皇后",
        "slug": "n-queens",
        "level": "HARD",
        "idea": "每行放一个，记录已用列和两类对角线编号 r−c、r+c，回溯时撤销。",
        "cost": "至多 O(n·n! + Rn²) 时间，O(n) 空间，不计 R 个结果",
        "code": "class Solution:\n    def solveNQueens(self, n):\n        cols, a, b = set(), set(), set()\n        path, ans = [], []\n        def dfs(r):\n            if r == n:\n                ans.append(['.' * c + 'Q' + '.' * (n-c-1) for c in path])\n                return\n            for c in range(n):\n                if c in cols or r-c in a or r+c in b:\n                    continue\n                cols.add(c)\n                a.add(r-c)\n                b.add(r+c)\n                path.append(c)\n                dfs(r + 1)\n                path.pop()\n                cols.remove(c)\n                a.remove(r-c)\n                b.remove(r+c)\n        dfs(0)\n        return ans\n",
        "structure": "三个集合存列、r−c 对角线、r+c 对角线，路径记录每行选择的列。",
        "method": "逐行放置和回溯剪枝",
        "steps": "每行枚举列，若三个集合都没有冲突就登记并递归下一行；完成后撤销。放满 n 行再根据列号构造棋盘。",
        "pitfall": "同一斜线由坐标差或和识别，不只检查相邻行。",
        "plain": "在 n×n 棋盘上放置 n 个互不攻击的皇后，列出所有棋盘。",
        "example": {
          "input": "n = 4",
          "output": "两种棋盘，其中一种：[ \".Q..\", \"...Q\", \"Q...\", \"..Q.\" ]",
          "explanation": "棋盘每行一个 Q，列也不冲突；任何两个 Q 都不在同一条斜线上。实际返回所有合法棋盘。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0051.n-queens.html"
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
        "idea": "二分找第一个大于等于目标的位置。所有比目标小的元素都应在插入点之前。",
        "cost": "O(log n) 时间，O(1) 空间",
        "code": "class Solution:\n    def searchInsert(self, nums, target):\n        l, r = 0, len(nums)\n        while l < r:\n            m = (l+r)//2\n            if nums[m] < target:\n                l = m+1\n            else:\n                r = m\n        return l\n",
        "structure": "有序数组与半开搜索区间 [l,r)。",
        "method": "二分查找下界",
        "steps": "中点值小于目标时丢掉中点及左侧；否则保留左侧并将 r 移到中点。有序性保证被丢掉的点都无法成为下界。",
        "pitfall": "目标大于所有数时返回 n。要求插入位置，所以不能只查相等。",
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
            "idea": "候选区间是 [left,right]，两端都包含。中点不相等就把它排除；搜索结束时 left 恰好是保持升序的插入位置。",
            "cost": "O(log n) 时间，O(1) 空间",
            "code": "class Solution:\n    def searchInsert(self, nums, target):\n        left, right = 0, len(nums) - 1\n        while left <= right:\n            mid = (left + right) // 2\n            if nums[mid] == target:\n                return mid\n            if nums[mid] < target:\n                left = mid + 1\n            else:\n                right = mid - 1\n        return left\n"
          }
        ]
      },
      {
        "id": 74,
        "title": "搜索二维矩阵",
        "slug": "search-a-2d-matrix",
        "level": "MEDIUM",
        "idea": "把矩阵看成一个升序数组，下标 p 对应第 p//n 行、第 p%n 列，在虚拟数组上二分。",
        "cost": "O(log(mn)) 时间，O(1) 空间",
        "code": "class Solution:\n    def searchMatrix(self, matrix, target):\n        n = len(matrix[0])\n        l, r = 0, len(matrix)*n - 1\n        while l <= r:\n            m = (l+r)//2\n            x = matrix[m//n][m%n]\n            if x == target:\n                return True\n            if x < target:\n                l = m+1\n            else:\n                r = m-1\n        return False\n",
        "structure": "原二维数组虚拟成一维有序数组，不复制数据。",
        "method": "在虚拟下标上二分",
        "steps": "用 [0,mn−1] 作为搜索区间；虚拟位置 p 映射到行 p//n、列 p%n。比较后只保留可能的一半。",
        "pitfall": "普通行列递增矩阵不一定能展开成全局有序数组；本题保证相邻行的首尾也有序。",
        "plain": "在每行升序、下一行首元素大于上一行尾元素的矩阵中判断目标是否存在。",
        "example": {
          "input": "matrix = [[2,4,7], [9,12,18]]；target = 8",
          "output": "False",
          "explanation": "7 是第一行最大值，9 是第二行最小值，中间没别的格子；夹在中间的 8 不存在。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0074.search-a-2d-matrix.html"
      },
      {
        "id": 34,
        "title": "在排序数组中查找元素的第一个和最后一个位置",
        "slug": "find-first-and-last-position-of-element-in-sorted-array",
        "level": "MEDIUM",
        "idea": "分别二分找第一个不小于目标和第一个大于目标的位置。后者减一就是右边界。",
        "cost": "O(log n) 时间，O(1) 空间",
        "code": "class Solution:\n    def searchRange(self, nums, target):\n        from bisect import bisect_left, bisect_right\n        left = bisect_left(nums, target)\n        if left == len(nums) or nums[left] != target:\n            return [-1, -1]\n        return [left, bisect_right(nums, target) - 1]\n",
        "structure": "有序数组，不额外保存搜索结果之外的数据。",
        "method": "用两次二分确定重复区间",
        "steps": "bisect_left 找第一个 ≥target 的位置；越界或不相等就失败。bisect_right 找第一个 >target 的位置，向左一格就是末下标。",
        "pitfall": "若目标不存在，两个插入点可能相同，必须先检查左端是否命中。",
        "plain": "返回目标值在有序数组中首次和末次出现的下标；找不到则返回 [−1,−1]。",
        "example": {
          "input": "nums = [1, 4, 4, 4, 9, 12]；target = 4",
          "output": "[1, 3]",
          "explanation": "三个 4 占据下标 1、2、3；只交最左、最右的下标，不用列出中间每个位置。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0034.find-first-and-last-position-of-element-in-sorted-array.html"
      },
      {
        "id": 33,
        "title": "搜索旋转排序数组",
        "slug": "search-in-rotated-sorted-array",
        "level": "MEDIUM",
        "idea": "中点两侧至少一半有序。检查目标是否落在那半的端点之间，决定下一轮保留哪边。",
        "cost": "O(log n) 时间，O(1) 空间",
        "code": "class Solution:\n    def search(self, nums, target):\n        l, r = 0, len(nums)-1\n        while l <= r:\n            m = (l+r)//2\n            if nums[m] == target:\n                return m\n            if nums[l] <= nums[m]:\n                if nums[l] <= target < nums[m]:\n                    r = m-1\n                else:\n                    l = m+1\n            elif nums[m] < target <= nums[r]:\n                l = m+1\n            else:\n                r = m-1\n        return -1\n",
        "structure": "旋转后的无重复数组，加闭区间左右下标。",
        "method": "每轮利用至少一半有序",
        "steps": "先比较中点与目标；再用左端和中点判断左半是否有序。对有序的一半检查目标是否落在数值边界内，由此决定保留哪半。",
        "pitfall": "区间边界要包含端点，而已检查的中点应排除。无重复是识别有序侧的重要条件。",
        "plain": "在由无重复升序数组旋转得到的数组中搜索目标，不存在则返回 −1。",
        "example": {
          "input": "nums = [12, 16, 2, 5, 8]；target = 5",
          "output": "3",
          "explanation": "原本从小到大的数从别处接上了；5 目前在从 0 开始数的下标 3，答案按旋转后的数组算。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0033.search-in-rotated-sorted-array.html"
      },
      {
        "id": 153,
        "title": "寻找旋转排序数组中的最小值",
        "slug": "find-minimum-in-rotated-sorted-array",
        "level": "MEDIUM",
        "idea": "中点值大于右端值时，最小值一定在中点右边；否则最小值在左半或就是中点。",
        "cost": "O(log n) 时间，O(1) 空间",
        "code": "class Solution:\n    def findMin(self, nums):\n        l, r = 0, len(nums)-1\n        while l < r:\n            m = (l+r)//2\n            if nums[m] > nums[r]:\n                l = m+1\n            else:\n                r = m\n        return nums[l]\n",
        "structure": "旋转数组和始终包含最小值的闭区间。",
        "method": "用右端辨别中点属于哪段",
        "steps": "若 nums[mid] 大于 nums[r]，断点在中点右侧，置 l=mid+1；否则最小值在中点或左侧，置 r=mid。",
        "pitfall": "第二种情况不能写成 r=mid−1，中点可能正是答案。未旋转数组也适用。",
        "plain": "在元素互不相同的旋转升序数组中求最小元素。",
        "example": {
          "input": "nums = [9, 12, 15, 2, 6]",
          "output": "2",
          "explanation": "有序序列把一截挪到前面后，最小值不一定还在开头；这里从 15 跌到 2。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0153.find-minimum-in-rotated-sorted-array.html"
      },
      {
        "id": 4,
        "title": "寻找两个正序数组的中位数",
        "slug": "median-of-two-sorted-arrays",
        "level": "HARD",
        "idea": "在较短数组上二分切口，另一切口由左半总长度决定。若两边的左最大值都不超过另一边的右最小值，切分正确。",
        "cost": "O(log(min(m,n)+1)) 时间，O(1) 空间",
        "code": "class Solution:\n    def findMedianSortedArrays(self, nums1, nums2):\n        a, b = nums1, nums2\n        if len(a) > len(b):\n            a, b = b, a\n        m, n = len(a), len(b)\n        l, r = 0, m\n        while l <= r:\n            i = (l+r)//2\n            j = (m+n+1)//2 - i\n            al = a[i-1] if i else float('-inf')\n            ar = a[i] if i < m else float('inf')\n            bl = b[j-1] if j else float('-inf')\n            br = b[j] if j < n else float('inf')\n            if al > br:\n                r = i-1\n            elif bl > ar:\n                l = i+1\n            elif (m+n) % 2:\n                return max(al, bl)\n            else:\n                return (max(al, bl) + min(ar, br)) / 2\n",
        "structure": "两个有序数组与两对切口边界值，不实际合并。",
        "method": "二分较短数组的切分位置",
        "steps": "固定左侧总元素数，以短数组切口决定另一个切口；左边界大过对侧右边界，就调整切口。满足交叉不等式时，从左最大与右最小计算中位数。",
        "pitfall": "切口在数组开头或末尾时用正负无穷作哨兵。奇数长度只取左侧最大。",
        "plain": "求两个升序数组合并后的中位数，要求对数级时间。",
        "example": {
          "input": "nums1 = [2, 8]；nums2 = [4, 10, 12, 20]",
          "output": "9.0",
          "explanation": "想象把两组混成排序后的 2、4、8、10、12、20。共六个数，取中间两个 8 和 10 的平均。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0004.median-of-two-sorted-arrays.html",
        "variants": [
          {
            "title": "找第 k 小：每轮排除一段",
            "idea": "把中位数变成找合并后第 k 小。比较两边前 k//2 项的末尾，较小那边的这些数都排不到第 k，直接跳过。偶数长度要找中间两项。",
            "cost": "O(log(m+n)) 时间，O(1) 空间",
            "code": "class Solution:\n    def findMedianSortedArrays(self, nums1, nums2):\n        def kth(k):\n            a = b = 0\n            while True:\n                if a == len(nums1):\n                    return nums2[b + k - 1]\n                if b == len(nums2):\n                    return nums1[a + k - 1]\n                if k == 1:\n                    return min(nums1[a], nums2[b])\n                i = min(len(nums1), a + k // 2)\n                j = min(len(nums2), b + k // 2)\n                if nums1[i - 1] <= nums2[j - 1]:\n                    k -= i - a\n                    a = i\n                else:\n                    k -= j - b\n                    b = j\n\n        n = len(nums1) + len(nums2)\n        middle = kth(n // 2 + 1)\n        return middle if n % 2 else (kth(n // 2) + middle) / 2\n"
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
        "idea": "左括号入栈；读到右括号必须与栈顶匹配。读取结束后栈应为空。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def isValid(self, s):\n        pair = {')':'(', ']':'[', '}':'{'}\n        stack = []\n        for c in s:\n            if c not in pair:\n                stack.append(c)\n            elif not stack or stack.pop() != pair[c]:\n                return False\n        return not stack\n",
        "structure": "栈存尚未匹配的左括号；字典记录每种右括号要求的左括号。",
        "method": "最近的左括号必须最先匹配",
        "steps": "左括号入栈，右括号遇到时检查栈是否非空且栈顶能配对。扫描完成后栈为空才成功。",
        "pitfall": "([)] 左右括号计数相同但嵌套顺序错误，必须按后进先出核对。",
        "plain": "判断只含三类括号的字符串是否合法匹配。",
        "example": {
          "input": "s = \"{[()]}()\"",
          "output": "True",
          "explanation": "从里面先合上圆括号，再合方括号，最后合花括号。末尾新的一对圆括号也配好了。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0020.valid-parentheses.html"
      },
      {
        "id": 155,
        "title": "最小栈",
        "slug": "min-stack",
        "level": "MEDIUM",
        "idea": "每个栈元素同时保存该位置对应的前缀最小值。从栈顶取出缓存值即可。",
        "cost": "每次 O(1) 时间，O(n) 空间",
        "code": "class MinStack:\n    def __init__(self):\n        self.stack = []\n\n    def push(self, val):\n        low = min(val, self.stack[-1][1]) if self.stack else val\n        self.stack.append((val, low))\n\n    def pop(self):\n        self.stack.pop()\n\n    def top(self):\n        return self.stack[-1][0]\n\n    def getMin(self):\n        return self.stack[-1][1]\n",
        "structure": "栈中每项保存 (本项值, 从底到该项的最小值)。",
        "method": "在每层缓存聚合信息",
        "steps": "入栈时将新值与旧栈顶记录的最小值比较；弹出后，下方栈顶自带当前最小值；top 和 getMin 分别读栈顶的两个字段。",
        "pitfall": "不要只用一个全局最小值，最小元素弹掉后就不知道该恢复成什么。",
        "plain": "实现支持 push、pop、top 和常数时间取最小值的栈。",
        "example": {
          "input": "push(4)，push(1)，push(3)，getMin()，pop()，pop()，top()，getMin()",
          "output": "查询结果依次为 1、4、4",
          "explanation": "先入 4、1、3，最小是 1。弹出两次会先去掉 3 再去掉 1，剩下 4 同时是栈顶和最小值。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0155.min-stack.html"
      },
      {
        "id": 394,
        "title": "字符串解码",
        "slug": "decode-string",
        "level": "MEDIUM",
        "idea": "左方括号把此前片段和重复次数压栈；遇到右方括号时，把当前片段重复后接回外层。",
        "cost": "O(n+W) 时间，O(n+W) 空间；W 为各层展开长度的总和",
        "code": "class Solution:\n    def decodeString(self, s):\n        stack, parts, count = [], [], 0\n        for c in s:\n            if c.isdigit():\n                count = count * 10 + int(c)\n            elif c == '[':\n                stack.append((parts, count))\n                parts, count = [], 0\n            elif c == ']':\n                parent, k = stack.pop()\n                parent.append(''.join(parts) * k)\n                parts = parent\n            else:\n                parts.append(c)\n        return ''.join(parts)\n",
        "structure": "栈保存外层的片段列表和重复次数，当前层另有片段列表。",
        "method": "把嵌套括号按栈展开",
        "steps": "数字累积成多位次数；见到 [ 时保存外层并清空当前层；见到 ] 时拼接并重复当前内容，接到恢复的外层中。",
        "pitfall": "重复次数在 [ 时入栈。3[a2[c]] 要先展开 2[c]，再把 acc 重复三次。",
        "plain": "解码 k[片段] 形式的字符串，括号可以嵌套。",
        "example": {
          "input": "s = \"2[x3[y]]z\"",
          "output": "\"xyyyxyyyz\"",
          "explanation": "先把 3[y] 变成 yyy，得到 xyyy；整段重复两次，最后接外面的 z。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0394.decode-string.html",
        "variants": [
          {
            "title": "两个栈：次数与外层字符串分开存",
            "idea": "读到左括号时把外层文本和重复次数分别压栈。读到右括号时，用重复后的当前段接回外层。从内到外展开；字符串拼接版短，输出很长时列表拼接更稳。",
            "cost": "O(n + W + L²) 时间上界，O(n+W) 空间；W 为各嵌套展开长度之和，L 为输出长度",
            "code": "class Solution:\n    def decodeString(self, s):\n        repetitions, prefixes = [], []\n        current, number = '', 0\n        for char in s:\n            if char.isdigit():\n                number = number * 10 + int(char)\n            elif char == '[':\n                repetitions.append(number)\n                prefixes.append(current)\n                current, number = '', 0\n            elif char == ']':\n                current = prefixes.pop() + current * repetitions.pop()\n            else:\n                current += char\n        return current\n"
          }
        ]
      },
      {
        "id": 739,
        "title": "每日温度",
        "slug": "daily-temperatures",
        "level": "MEDIUM",
        "idea": "用栈保存尚未找到答案的日期。读到更高温度时弹出所有能确定答案的栈顶。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def dailyTemperatures(self, temperatures):\n        ans = [0] * len(temperatures)\n        stack = []\n        for i, t in enumerate(temperatures):\n            while stack and t > temperatures[stack[-1]]:\n                j = stack.pop()\n                ans[j] = i-j\n            stack.append(i)\n        return ans\n",
        "structure": "栈保存还没找到更高温度的日期下标，其温度从底到顶不升。",
        "method": "单调栈找右侧首个更大值",
        "steps": "每读一个新温度，就弹掉所有温度严格小于它的栈顶；当前下标减被弹出的下标是等待天数。然后把当前日期入栈。",
        "pitfall": "同温不算更暖，不能弹出；最后留在栈里的日期保留答案 0。",
        "plain": "对每一天求首次遇到更暖天气还需等几天，若以后没有更暖的一天则为零。",
        "example": {
          "input": "temperatures = [64, 66, 66, 63, 69]",
          "output": "[1, 3, 2, 1, 0]",
          "explanation": "第一个 66 得等到 69 才算变暖，另一个 66 不算。最后一天之后没有记录，所以填 0。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0739.daily-temperatures.html"
      },
      {
        "id": 84,
        "title": "柱状图中最大的矩形",
        "slug": "largest-rectangle-in-histogram",
        "level": "HARD",
        "idea": "栈保存高度不降的柱下标。遇到较矮柱时，为弹出的柱确定右边界；新栈顶给出左边界。末尾用零高度收尾。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def largestRectangleArea(self, heights):\n        stack, best = [], 0\n        for i in range(len(heights)+1):\n            h = heights[i] if i < len(heights) else 0\n            while stack and heights[stack[-1]] > h:\n                height = heights[stack.pop()]\n                left = stack[-1] if stack else -1\n                best = max(best, height * (i-left-1))\n            stack.append(i)\n        return best\n",
        "structure": "单调不降的高度下标栈，加一个末尾虚拟零柱。",
        "method": "找每根柱作为最低高度时能延伸的范围",
        "steps": "遇到较低柱就弹出栈顶高度。当前下标是右边界，新栈顶是左边界，宽度是两边下标之差减一；在弹出时计算面积。",
        "pitfall": "末尾补零让此前没遇到右侧矮柱的正高度也出栈。相等高度可一起留栈，较早的那根最终会算到更宽范围。",
        "plain": "宽度均为 1 的柱状图里，求横跨连续柱子的最大矩形面积。",
        "example": {
          "input": "heights = [3, 4, 2, 4]",
          "output": "8",
          "explanation": "横跨四根柱时最矮的是 2，可以放宽 4、高 2 的矩形，面积 8；再增高就必须缩小宽度。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0084.largest-rectangle-in-histogram.html"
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
        "idea": "只留目前最大的 k 个数。这 k 个里面最小的就是当前的第 k 大。",
        "cost": "O(n log(k+1)) 时间，O(k) 空间",
        "code": "class Solution:\n    def findKthLargest(self, nums, k):\n        from heapq import heapify, heapreplace\n\n        heap = nums[:k]\n        heapify(heap)\n        for i in range(k, len(nums)):\n            if nums[i] > heap[0]:\n                heapreplace(heap, nums[i])\n        return heap[0]\n",
        "structure": "容量为 k 的小顶堆，堆顶是入选门槛。",
        "method": "用小顶堆保留前 k 大",
        "steps": "把前 k 项建成堆。扫描剩下的数，只有当新值比堆顶大才替换堆顶；最后直接读堆顶。",
        "pitfall": "重复值仍各占一个名次。只保留 k 项即可，不用排序整个数组。",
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
            "idea": "把第 k 大换成升序下标 n−k。随机取分界值，把原数组当前区间分成小于、等于、大于三段，只继续处理目标所在的一段。大量重复值可被一次跳过；会改动数组。",
            "cost": "期望 O(n) 时间，最坏 O(n²)，O(1) 空间",
            "code": "class Solution:\n    def findKthLargest(self, nums, k):\n        from random import randint\n\n        target = len(nums) - k\n        lo, hi = 0, len(nums) - 1\n        while lo <= hi:\n            pivot = nums[randint(lo, hi)]\n            a = i = lo\n            b = hi\n            while i <= b:\n                if nums[i] < pivot:\n                    nums[a], nums[i] = nums[i], nums[a]\n                    a += 1\n                    i += 1\n                elif nums[i] > pivot:\n                    nums[b], nums[i] = nums[i], nums[b]\n                    b -= 1\n                else:\n                    i += 1\n            if a <= target <= b:\n                return pivot\n            if target < a:\n                hi = a - 1\n            else:\n                lo = b + 1\n"
          }
        ]
      },
      {
        "id": 347,
        "title": "前 K 个高频元素",
        "slug": "top-k-frequent-elements",
        "level": "MEDIUM",
        "idea": "先数清每个数字出现几次，再按频次分组，从最高频开始取。",
        "cost": "O(n) 时间，O(u) 空间；u 为不同数字数",
        "code": "class Solution:\n    def topKFrequent(self, nums, k):\n        from collections import Counter, defaultdict\n\n        buckets = defaultdict(list)\n        for value, count in Counter(nums).items():\n            buckets[count].append(value)\n\n        answer = []\n        for count in range(len(nums), 0, -1):\n            answer.extend(buckets.get(count, ()))\n            if len(answer) >= k:\n                return answer[:k]\n",
        "structure": "Counter 存数字的频次；defaultdict(list) 把频次相同的数放在同一桶。",
        "method": "按频次分桶，再倒序取数",
        "steps": "拿到每个数字的次数后，将它放入该次数的桶。频次最大不超过数组长度，倒着查这些频次；一旦取够 k 个不同的数就返回。",
        "pitfall": "桶里装的是不同数值。用字典只建有内容的桶，扫频次时不创建空桶，也不用排序。",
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
            "idea": "先计数，再把 (频次, 数字) 放入小顶堆。超出 k 个时丢掉频次最低的候选。k 较小时适合用来练堆；最后只返回数字。",
            "cost": "O(n + u log(k+1)) 时间，O(u) 空间；u 为不同值个数",
            "code": "class Solution:\n    def topKFrequent(self, nums, k):\n        from collections import Counter\n        from heapq import heappop, heappush\n\n        heap = []\n        for value, count in Counter(nums).items():\n            heappush(heap, (count, value))\n            if len(heap) > k:\n                heappop(heap)\n        return [value for _, value in heap]\n"
          }
        ]
      },
      {
        "id": 295,
        "title": "数据流的中位数",
        "slug": "find-median-from-data-stream",
        "level": "HARD",
        "idea": "用大顶堆保存较小的一半、小顶堆保存较大的一半。小的一半与大的一半同长或多一个，中位数只看堆顶。",
        "cost": "插入 O(log n)，查询 O(1)，空间 O(n)",
        "code": "from heapq import heappush, heappop\n\nclass MedianFinder:\n    def __init__(self):\n        self.low, self.high = [], []\n\n    def addNum(self, num):\n        heappush(self.low, -num)\n        heappush(self.high, -heappop(self.low))\n        if len(self.high) > len(self.low):\n            heappush(self.low, -heappop(self.high))\n\n    def findMedian(self):\n        if len(self.low) > len(self.high):\n            return -self.low[0]\n        return (self.high[0] - self.low[0]) / 2\n",
        "structure": "两个堆：小半部分用负数模拟大顶堆，大半部分用小顶堆。",
        "method": "动态维护中间分界",
        "steps": "新数先压入小半，把小半最大值转到大半；若大半更长，把大半最小值移回来。随后可按奇偶从堆顶算中位数。",
        "pitfall": "两堆不仅要平衡，还要保证小半的最大值不超过大半的最小值。读取小半堆顶要还原符号。",
        "plain": "实现一个结构，连续接收整数，并支持查询目前所有数的中位数。",
        "example": {
          "input": "addNum(9)，addNum(2)，findMedian()，addNum(4)，findMedian()",
          "output": "两次查询是 5.5、4",
          "explanation": "只有 2 和 9 时，取两者的平均；再加入 4，排成 2、4、9，直接取正中间的 4。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0295.find-median-from-data-stream.html"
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
        "idea": "扫描时保存目前最低买价，用当前价格减它更新利润。无正利润就不交易。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def maxProfit(self, prices):\n        low, best = float('inf'), 0\n        for price in prices:\n            low = min(low, price)\n            best = max(best, price-low)\n        return best\n",
        "structure": "两个标量记录历史最低价和目前最高利润。",
        "method": "单遍贪心：把今天当卖出日",
        "steps": "扫描到今天时更新最低买价，再用今天价格减最低价，更新答案。这样每天都检查了截至该日可取得的最大收益。",
        "pitfall": "只允许在更早或当天的价格里选最低值。全程下跌时保持答案为 0。",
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
            "idea": "每一天保留两种最佳余额。持有时可沿用旧状态或今天才买；未持有时可沿用旧状态或今天卖出。买入转移不使用卖出收益，所以最多一笔交易。",
            "cost": "O(n) 时间，O(1) 空间",
            "code": "class Solution:\n    def maxProfit(self, prices):\n        holding, cash = -prices[0], 0\n        for price in prices:\n            cash = max(cash, holding + price)\n            holding = max(holding, -price)\n        return cash\n"
          }
        ]
      },
      {
        "id": 55,
        "title": "跳跃游戏",
        "slug": "jump-game",
        "level": "MEDIUM",
        "idea": "沿可到达的位置扩展最远边界。如果下一个位置已经超过边界，就不能继续。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def canJump(self, nums):\n        far = 0\n        for i, x in enumerate(nums):\n            if i > far:\n                return False\n            far = max(far, i+x)\n            if far >= len(nums)-1:\n                return True\n        return True\n",
        "structure": "数组和一个已知可达的最右下标 far。",
        "method": "贪心扩展可达区间",
        "steps": "只从当前已能到达的下标扩展 far=max(far,i+nums[i])。一旦覆盖末尾就成功；若发现 i>far，则前缀无法再扩展。",
        "pitfall": "数值代表最大跳距，你可以跳得更短。不能直接跳到当前允许的最远格再只从那里出发。",
        "plain": "每个位置的值是可向前跳的最大步数，判断能否从首位到末位。",
        "example": {
          "input": "nums = [2, 1, 0, 3, 1]",
          "output": "False",
          "explanation": "从首格最多到下标 2；从下标 1 也最多到下标 2，而那里不能再跳，所以碰不到最后一格。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0055.jump-game.html"
      },
      {
        "id": 45,
        "title": "跳跃游戏 II",
        "slug": "jump-game-ii",
        "level": "MEDIUM",
        "idea": "把当前步数可达的范围看成一层。扫描到本层右界时，才跳一次并将右界扩为本层所能触及的最远点。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def jump(self, nums):\n        steps = end = far = 0\n        for i in range(len(nums)-1):\n            far = max(far, i+nums[i])\n            if i == end:\n                steps += 1\n                end = far\n        return steps\n",
        "structure": "数组、当前层右界 end、下一层最远点 far 和跳数。",
        "method": "用贪心边界模拟 BFS 层次",
        "steps": "扫描当前步数能覆盖的所有位置并更新 far；到 end 时才增加一步，把 end 更新为 far。一直处理到倒数第二格。",
        "pitfall": "不要每看到一个更远位置就加步数。到最后一格后无需继续跳。",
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
            "idea": "dp[i] 记到 i 的最少跳数。每个能到的位置都向后更新它能跳到的下一批位置。思路容易推导，但长跳会重复更新许多位置，正式提交优先选贪心。",
            "cost": "O(n²) 时间上界，O(n) 空间",
            "code": "class Solution:\n    def jump(self, nums):\n        steps = [len(nums)] * len(nums)\n        steps[0] = 0\n        for i, reach in enumerate(nums):\n            stop = min(len(nums), i + reach + 1)\n            for j in range(i + 1, stop):\n                steps[j] = min(steps[j], steps[i] + 1)\n        return steps[-1]\n"
          }
        ]
      },
      {
        "id": 763,
        "title": "划分字母区间",
        "slug": "partition-labels",
        "level": "MEDIUM",
        "idea": "先记每个字符最后出现的位置。扫到字符就扩张本段终点，到达终点时切一段。",
        "cost": "O(n) 时间，O(字母种数) 空间",
        "code": "class Solution:\n    def partitionLabels(self, s):\n        last = {c:i for i,c in enumerate(s)}\n        left = right = 0\n        ans = []\n        for i, c in enumerate(s):\n            right = max(right, last[c])\n            if i == right:\n                ans.append(i-left+1)\n                left = i+1\n        return ans\n",
        "structure": "哈希表存字符的最后下标，两根边界记录正在形成的段。",
        "method": "贪心取尽早的合法切点",
        "steps": "读到字符时，将当前右界扩到该字符最后出现的位置；扫描恰好追上右界时，段内字母已不会出现在段外，可以立即切开。",
        "pitfall": "右界不能缩小。若段内后来遇到的字符在更远处再现，必须把那段也纳入。",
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
            "idea": "每种字母出现的最左、最右位置之间不能切开。按起点处理这些区间，把重叠的合成一段。适合联系「合并区间」。",
            "cost": "O(n + u log(u+1)) 时间，O(u) 空间；u 为字母种数",
            "code": "class Solution:\n    def partitionLabels(self, s):\n        bounds = {}\n        for i, char in enumerate(s):\n            first = bounds[char][0] if char in bounds else i\n            bounds[char] = (first, i)\n        merged = []\n        for left, right in sorted(bounds.values()):\n            if merged and left <= merged[-1][1]:\n                start, end = merged[-1]\n                merged[-1] = (start, max(end, right))\n            else:\n                merged.append((left, right))\n        return [right - left + 1 for left, right in merged]\n"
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
        "idea": "末步要么从 n−1 来，要么从 n−2 来。只需保存相邻两个状态。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def climbStairs(self, n):\n        a, b = 1, 1\n        for _ in range(n):\n            a, b = b, a+b\n        return a\n",
        "structure": "两个滚动状态，表示相邻楼层的走法数。",
        "method": "用最后一步建立递推",
        "steps": "第 n 级的最后一步只能来自 n−1 或 n−2，因此把这两个状态相加；每次前进一层就滚动更新。",
        "pitfall": "第 0 级有一种走法：什么都不做。第 1 级也只有一种。",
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
            "idea": "dp[i] 记录到第 i 阶的走法数。第 0 阶和第 1 阶各有一种；之后把前两项相加。适合先把递推过程写出来再做滚动优化。",
            "cost": "O(n) 时间，O(n) 空间",
            "code": "class Solution:\n    def climbStairs(self, n):\n        ways = [1] * (n + 1)\n        for i in range(2, n + 1):\n            ways[i] = ways[i - 1] + ways[i - 2]\n        return ways[n]\n"
          }
        ]
      },
      {
        "id": 118,
        "title": "杨辉三角",
        "slug": "pascals-triangle",
        "level": "EASY",
        "idea": "每行两端都是 1；中间位置等于上一行相邻两个值之和。",
        "cost": "O(n²) 时间和结果空间，O(1) 额外空间",
        "code": "class Solution:\n    def generate(self, numRows):\n        ans = []\n        for i in range(numRows):\n            row = [1] * (i+1)\n            for j in range(1, i):\n                row[j] = ans[-1][j-1] + ans[-1][j]\n            ans.append(row)\n        return ans\n",
        "structure": "二维列表保存每一行，不必另建动态规划表。",
        "method": "按行递推",
        "steps": "第 i 行有 i+1 格，先全部填成 1；再对内部格把上一行的左上、右上两个数相加。",
        "pitfall": "每行都是新列表，不能让各行共享同一个列表。第一行和第二行没有内部格。",
        "plain": "生成杨辉三角的前 numRows 行。",
        "example": {
          "input": "numRows = 5",
          "output": "[[1], [1,1], [1,2,1], [1,3,3,1], [1,4,6,4,1]]",
          "explanation": "每行两端填 1，中间由上一行挨着的两个数字相加。最后一行正中的 6 就来自 3+3。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0118.pascals-triangle.html"
      },
      {
        "id": 198,
        "title": "打家劫舍",
        "slug": "house-robber",
        "level": "MEDIUM",
        "idea": "在第 i 间选择跳过，保留前 i−1 间最优值；或者选择它，把金额加到前 i−2 间最优值。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def rob(self, nums):\n        prev, best = 0, 0\n        for x in nums:\n            prev, best = best, max(best, prev+x)\n        return best\n",
        "structure": "两个滚动状态分别保存前 i−2 间、前 i−1 间的最佳金额。",
        "method": "选或不选的线性动态规划",
        "steps": "遇到一间房，跳过就保留前一状态，选择就把金额加到前前状态；取最大值，更新两个状态。",
        "pitfall": "不能只挑金额最高的房子，也不能简单选奇数位或偶数位。选择当前房时不可接前一状态。",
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
            "idea": "dp[i] 是前 i 间最多拿多少。跳过当前房接 dp[i−1]，抢当前房接 dp[i−2]。保留整张表便于手推，也能据此回溯选择。",
            "cost": "O(n) 时间，O(n) 空间",
            "code": "class Solution:\n    def rob(self, nums):\n        best = [0] * (len(nums) + 1)\n        for i, money in enumerate(nums, 1):\n            earlier = best[i - 2] if i >= 2 else 0\n            best[i] = max(best[i - 1], earlier + money)\n        return best[-1]\n"
          },
          {
            "title": "两种状态：这间抢或不抢",
            "idea": "跳过当前房时，上一间可以抢也可以不抢；抢当前房时，上一间只能跳过。适合练习按最后一个决策拆状态。",
            "cost": "O(n) 时间，O(1) 空间",
            "code": "class Solution:\n    def rob(self, nums):\n        skip = take = 0\n        for money in nums:\n            skip, take = max(skip, take), skip + money\n        return max(skip, take)\n"
          }
        ]
      },
      {
        "id": 279,
        "title": "完全平方数",
        "slug": "perfect-squares",
        "level": "MEDIUM",
        "idea": "把每个平方数看成可以反复使用的面额，目标是用最少的项凑成 n。",
        "cost": "O(n√n) 时间，O(n) 空间",
        "code": "class Solution:\n    def numSquares(self, n):\n        from math import isqrt\n\n        dp = [0] + [n] * n\n        for base in range(1, isqrt(n) + 1):\n            square = base * base\n            for total in range(square, n + 1):\n                dp[total] = min(dp[total], dp[total - square] + 1)\n        return dp[n]\n",
        "structure": "一维数组 dp，dp[x] 记录凑出 x 的最少项数。",
        "method": "完全背包：按平方数枚举，金额升序更新",
        "steps": "令 dp[0]=0，其他位置先设成 n（最差可全用 1）。每取一个平方数 square，从小到大更新 x，比较旧答案和 dp[x−square]+1。",
        "pitfall": "金额要升序遍历，这样计算 18 时可以接着本轮已更新的 9，再用一个 9。",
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
            "idea": "对每个金额 x，枚举可作为最后一项的平方数。剩下的金额更小，答案已知。可和主解法对比两层循环交换后状态含义的变化。",
            "cost": "O(n√n) 时间，O(n) 空间",
            "code": "class Solution:\n    def numSquares(self, n):\n        from math import isqrt\n        dp = [0] + [n] * n\n        for total in range(1, n + 1):\n            for base in range(1, isqrt(total) + 1):\n                dp[total] = min(dp[total], 1 + dp[total - base * base])\n        return dp[n]\n"
          }
        ]
      },
      {
        "id": 322,
        "title": "零钱兑换",
        "slug": "coin-change",
        "level": "MEDIUM",
        "idea": "设 dp[x] 是金额 x 的最小枚数。尝试每种硬币作为最后一枚，从 dp[x−coin] 加一。",
        "cost": "O(A·C) 时间，O(A) 空间；A 为金额，C 为面额数",
        "code": "class Solution:\n    def coinChange(self, coins, amount):\n        bad = amount+1\n        dp = [0] + [bad] * amount\n        for coin in coins:\n            for x in range(coin, amount+1):\n                dp[x] = min(dp[x], dp[x-coin]+1)\n        return dp[amount] if dp[amount] != bad else -1\n",
        "structure": "一维 dp 数组和表示不可达的哨兵 amount+1。",
        "method": "完全背包，求最小枚数",
        "steps": "dp[0]=0。对每种硬币，金额从面额开始升序更新；当前位置与 dp[x−coin]+1 取小者，允许使用本轮已经更新的状态。",
        "pitfall": "升序是为了重复使用同一硬币；倒序会变成每个面额只用一次。最终仍是哨兵就返回 -1。",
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
            "idea": "每次把一枚硬币看成最后加进去的面额；用更小金额的最优解加一。无解用 amount+1 表示。适合从最后一步推导。",
            "cost": "O(A·C) 时间，O(A) 空间",
            "code": "class Solution:\n    def coinChange(self, coins, amount):\n        impossible = amount + 1\n        fewest = [0] + [impossible] * amount\n        for total in range(1, amount + 1):\n            for coin in coins:\n                if coin <= total:\n                    fewest[total] = min(fewest[total], fewest[total - coin] + 1)\n        return -1 if fewest[amount] == impossible else fewest[amount]\n"
          }
        ]
      },
      {
        "id": 139,
        "title": "单词拆分",
        "slug": "word-break",
        "level": "MEDIUM",
        "idea": "把可达前缀当成切分起点，用 startswith 检查从该处能接哪些词，并标记新的可达前缀。",
        "cost": "O(n·词典总字符数) 时间，O(n) 空间",
        "code": "class Solution:\n    def wordBreak(self, s, wordDict):\n        ok = [True] + [False] * len(s)\n        for i in range(len(s)):\n            if ok[i]:\n                for word in wordDict:\n                    if s.startswith(word, i):\n                        ok[i+len(word)] = True\n        return ok[-1]\n",
        "structure": "布尔数组 ok[i] 记录前 i 个字符能否成功切分，原词典列表用来检查下一段。",
        "method": "从可达前缀扩展的动态规划",
        "steps": "空前缀可达。从左到右扫描可达位置 i；若某个单词恰在 i 开始，就将 i+词长 标为可达。最终看字符串尾端。",
        "pitfall": "标记的是切分位置，不是字符本身。只向前扩展，因此无需回头遍历。",
        "plain": "判断字符串能否切成若干词典里的单词；词典中的词可以重复使用。",
        "example": {
          "input": "s = \"bluebluebird\"；wordDict = [\"blue\", \"bird\"]",
          "output": "True",
          "explanation": "从左到右切成 blue、blue、bird，一个词可以用两次，但中间不能跳过任何字母。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0139.word-break.html",
        "variants": [
          {
            "title": "按右端点判断前缀能否切开",
            "idea": "用哈希集合查单词。固定待验证前缀的右端，向左找一个已能切开的分界点；分界点到右端必须是词典中的词。限制检查范围为最长词长。",
            "cost": "最坏 O(nL² + D) 时间，O(n + D) 空间；L 为最长词长，D 为词典总字符数，切片和哈希也计入",
            "code": "class Solution:\n    def wordBreak(self, s, wordDict):\n        words = set(wordDict)\n        limit = max(map(len, words), default=0)\n        possible = [True] + [False] * len(s)\n        for end in range(1, len(s) + 1):\n            for start in range(max(0, end - limit), end):\n                if possible[start] and s[start:end] in words:\n                    possible[end] = True\n                    break\n        return possible[-1]\n"
          },
          {
            "title": "回溯 + 记忆化",
            "idea": "从当前切分点试每个能接上的词。用缓存记住这个位置之后能否切开，避免不同的前缀重复搜索同一个后缀。",
            "cost": "最坏 O(n·D) 时间，O(n) 额外空间；D 为词典总字符数",
            "code": "class Solution:\n    def wordBreak(self, s, wordDict):\n        from functools import cache\n\n        @cache\n        def can(start):\n            if start == len(s):\n                return True\n            for word in wordDict:\n                if s.startswith(word, start) and can(start + len(word)):\n                    return True\n            return False\n\n        return can(0)\n"
          }
        ]
      },
      {
        "id": 300,
        "title": "最长递增子序列",
        "slug": "longest-increasing-subsequence",
        "level": "MEDIUM",
        "idea": "tails[i] 是长度 i+1 的递增子序列可达到的最小尾值。二分替换第一个不小于 x 的位置，否则扩展。",
        "cost": "O(n log n) 时间，O(n) 空间",
        "code": "class Solution:\n    def lengthOfLIS(self, nums):\n        from bisect import bisect_left\n        tails = []\n        for x in nums:\n            i = bisect_left(tails, x)\n            if i == len(tails):\n                tails.append(x)\n            else:\n                tails[i] = x\n        return len(tails)\n",
        "structure": "tails 列表保存各长度的最小可能尾值。",
        "method": "贪心维护最优尾部，用二分更新",
        "steps": "查 x 应替换的第一个 ≥x 的尾值，替换会降低同长度接续的门槛；若没有可替换的，就追加并增长长度。",
        "pitfall": "tails 不一定就是原数组里的一条合法子序列。要严格递增，所以用 bisect_left，重复值不会增加长度。",
        "plain": "求严格递增子序列的最长长度，不要求元素相邻。",
        "example": {
          "input": "nums = [5, 2, 2, 6, 3, 8]",
          "output": "3",
          "explanation": "可选下标 1、4、5 的 2、3、8。允许跳过元素，但两个相等的 2 不能都拿来当作严格递增的一部分。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0300.longest-increasing-subsequence.html",
        "variants": [
          {
            "title": "动态规划：枚举前一个位置",
            "idea": "dp[i] 是以 nums[i] 收尾的最长长度。枚举所有位置 j<i，只有 nums[j]<nums[i] 才能把当前数接上去。最适合先理解子序列怎么接。",
            "cost": "O(n²) 时间，O(n) 空间",
            "code": "class Solution:\n    def lengthOfLIS(self, nums):\n        ending = [1] * len(nums)\n        for i, value in enumerate(nums):\n            for j in range(i):\n                if nums[j] < value:\n                    ending[i] = max(ending[i], ending[j] + 1)\n        return max(ending, default=0)\n"
          }
        ]
      },
      {
        "id": 152,
        "title": "乘积最大子数组",
        "slug": "maximum-product-subarray",
        "level": "MEDIUM",
        "idea": "同时保留以当前位置结束的最大和最小乘积；乘负数会交换大小，再和从当前位置单独开始比较。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def maxProduct(self, nums):\n        low = high = best = nums[0]\n        for i in range(1, len(nums)):\n            x = nums[i]\n            a, b = low*x, high*x\n            low, high = min(x,a,b), max(x,a,b)\n            best = max(best, high)\n        return best\n",
        "structure": "low、high 记录当前结尾的最小和最大乘积，best 保存全局最大。",
        "method": "同时保留正负两种极端状态",
        "steps": "用旧 low、high 分别乘当前值 x，再与单独选 x 比较，得到新 low、high。每步用新 high 更新答案。",
        "pitfall": "负数会使最小值变成最大值。例如 [-2,3,-4] 的 24 来自上一位置的负乘积。两个旧状态都要保留到计算完。",
        "plain": "求非空连续子数组的最大乘积。",
        "example": {
          "input": "nums = [-3, 2, -4, 0, 5]",
          "output": "24",
          "explanation": "连续取 [-3,2,-4]，两个负数抵消，乘积是 24。不能跨过零把最后的 5 也拼进所选片段。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0152.maximum-product-subarray.html"
      },
      {
        "id": 416,
        "title": "分割等和子集",
        "slug": "partition-equal-subset-sum",
        "level": "MEDIUM",
        "idea": "总和为奇数直接失败。否则把问题化为找总和的一半，用倒序更新确保每个值只使用一次。",
        "cost": "O(nS) 时间，O(S) 空间；S 为总和的一半",
        "code": "class Solution:\n    def canPartition(self, nums):\n        total = sum(nums)\n        if total % 2:\n            return False\n        target = total//2\n        dp = [True] + [False] * target\n        for x in nums:\n            for j in range(target, x-1, -1):\n                dp[j] = dp[j] or dp[j-x]\n            if dp[target]:\n                return True\n        return dp[target]\n",
        "structure": "一维布尔数组，dp[s] 表示已处理元素中能否组成和 s。",
        "method": "把等分转为 0/1 背包",
        "steps": "总和为偶数才有可能。以一半作为目标，加入每个数 x 时从目标向下更新 dp[s]，看 dp[s−x] 是否可达。",
        "pitfall": "倒序保证 dp[s−x] 仍是这一轮之前的状态，否则同一个元素会被用多次。",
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
            "idea": "把数字同时当重量和价值，dp[c] 记录容量 c 内能装出的最大和。每项倒序更新，最后最大和等于目标便可平分。",
            "cost": "O(nS) 时间，O(S) 空间；S 为总和的一半",
            "code": "class Solution:\n    def canPartition(self, nums):\n        total = sum(nums)\n        if total % 2:\n            return False\n        half = total // 2\n        best = [0] * (half + 1)\n        for x in nums:\n            for capacity in range(half, x - 1, -1):\n                best[capacity] = max(best[capacity], x + best[capacity - x])\n        return best[-1] == half\n"
          },
          {
            "title": "二维布尔背包：逐行记录选或不选",
            "idea": "每行表示多看一个数。上一行已能凑到 s 就不选；若上一行能凑到 s−x 就选 x。逐行版本更容易看出每个数只能用一次。",
            "cost": "O(nS) 时间，O(nS) 空间；S 为总和的一半",
            "code": "class Solution:\n    def canPartition(self, nums):\n        total = sum(nums)\n        if total % 2:\n            return False\n        half = total // 2\n        table = [[True] + [False] * half for _ in range(len(nums) + 1)]\n        for i, x in enumerate(nums, 1):\n            for s in range(1, half + 1):\n                table[i][s] = table[i - 1][s] or (s >= x and table[i - 1][s - x])\n        return table[-1][-1]\n"
          }
        ]
      },
      {
        "id": 32,
        "title": "最长有效括号",
        "slug": "longest-valid-parentheses",
        "level": "HARD",
        "idea": "配对成功后，用当前位置减去栈顶下标，就能算出紧贴当前位置的最长合法片段。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def longestValidParentheses(self, s):\n        stack = [-1]\n        longest = 0\n        for i, char in enumerate(s):\n            if char == '(':\n                stack.append(i)\n                continue\n\n            stack.pop()\n            if stack:\n                longest = max(longest, i - stack[-1])\n            else:\n                stack.append(i)\n        return longest\n",
        "structure": "栈存未配对的左括号下标；栈底是最近断点，起初用 -1。",
        "method": "用下标栈匹配括号和记录断点",
        "steps": "遇到左括号就入栈。遇到右括号就弹一次：若栈空，当前右括号成为新断点；否则用当前下标减栈顶来更新最长长度。",
        "pitfall": "额外的右括号会切断连续片段，不能跨过它。初始的 -1 让从下标 0 开始的片段也能正确计算。",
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
            "idea": "遇到右括号，先跳过前一个位置结尾的合法段，再检查更前方能否找到左括号。匹配以后加上这一对和可能紧接在左侧的合法段。",
            "cost": "O(n) 时间，O(n) 空间",
            "code": "class Solution:\n    def longestValidParentheses(self, s):\n        dp = [0] * len(s)\n        for i in range(1, len(s)):\n            left = i - dp[i - 1] - 1\n            if s[i] == ')' and left >= 0 and s[left] == '(':\n                dp[i] = 2 + dp[i - 1]\n                if left:\n                    dp[i] += dp[left - 1]\n        return max(dp, default=0)\n"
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
        "idea": "每条路都刚好走 m−1 次向下、n−1 次向右；只要选定哪几步向下，整条路就确定了。",
        "cost": "组合数需处理至多 min(m,n)−1 项；整数运算开销随位数变化，不需要 DP 表",
        "code": "class Solution:\n    def uniquePaths(self, m, n):\n        from math import comb\n\n        steps = m + n - 2\n        down = m - 1\n        return comb(steps, down)\n",
        "structure": "不需要数组；用 math.comb 计算组合数。",
        "method": "把路径计数转成组合数",
        "steps": "总步数是 m+n−2。选择其中 m−1 步往下，其余往右，组合数就是答案。",
        "pitfall": "行数和列数比对应方向的步数多 1。单行或单列也适用，只有一条路。",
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
            "idea": "到达边缘的格子只有一种走法；内部格的走法数等于上方加左方。保留整张表，适合看清路径计数来自哪里。",
            "cost": "O(mn) 时间，O(mn) 空间",
            "code": "class Solution:\n    def uniquePaths(self, m, n):\n        paths = [[1] * n for _ in range(m)]\n        for r in range(1, m):\n            for c in range(1, n):\n                paths[r][c] = paths[r - 1][c] + paths[r][c - 1]\n        return paths[-1][-1]\n"
          },
          {
            "title": "滚动动态规划：只留一行",
            "idea": "从左往右更新。当前位置的旧值是上方走法数，左边的新值是左方走法数。状态和二维版本一样，只减少存储。",
            "cost": "O(mn) 时间，O(min(m,n)) 空间",
            "code": "class Solution:\n    def uniquePaths(self, m, n):\n        rows, cols = sorted((m, n), reverse=True)\n        paths = [1] * cols\n        for _ in range(1, rows):\n            for c in range(1, cols):\n                paths[c] += paths[c - 1]\n        return paths[-1]\n"
          },
          {
            "title": "记忆化搜索：从终点反推来路",
            "idea": "要到 (r,c) 只能从上方或左方来，边缘直接返回 1。缓存每个坐标的答案，避免重复递归。和二维表是同一个递推关系，求值顺序相反。",
            "cost": "O(mn) 时间，O(mn) 空间",
            "code": "class Solution:\n    def uniquePaths(self, m, n):\n        from functools import cache\n\n        @cache\n        def ways(r, c):\n            if r == 0 or c == 0:\n                return 1\n            return ways(r - 1, c) + ways(r, c - 1)\n\n        return ways(m - 1, n - 1)\n"
          }
        ]
      },
      {
        "id": 64,
        "title": "最小路径和",
        "slug": "minimum-path-sum",
        "level": "MEDIUM",
        "idea": "扫到每个格子就把它改成「从起点走到这里的最低总和」，后面的格子能直接利用它。",
        "cost": "O(mn) 时间，O(1) 额外空间",
        "code": "class Solution:\n    def minPathSum(self, grid):\n        for row in range(len(grid)):\n            for col in range(len(grid[0])):\n                if row and col:\n                    grid[row][col] += min(grid[row - 1][col], grid[row][col - 1])\n                elif row:\n                    grid[row][col] += grid[row - 1][col]\n                elif col:\n                    grid[row][col] += grid[row][col - 1]\n        return grid[-1][-1]\n",
        "structure": "原网格兼作二维 DP 表，不另开数组。",
        "method": "原地动态规划，比较上方和左方",
        "steps": "起点保持原值；第一行只能从左来，第一列只能从上来。内部格子在原值上加左、上累计和中的较小值。",
        "pitfall": "这个版本会改传入的 grid；如果调用方要保留原数据，可选择滚动数组法。",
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
            "idea": "一行数组保存累计代价。从左向右更新；当前位置旧值来自上方，左边新值来自左方。用无穷大隔开越界状态。",
            "cost": "O(mn) 时间，O(n) 空间",
            "code": "class Solution:\n    def minPathSum(self, grid):\n        costs = [float('inf')] * (len(grid[0]) + 1)\n        costs[1] = 0\n        for row in grid:\n            for j, value in enumerate(row, 1):\n                costs[j] = value + min(costs[j], costs[j - 1])\n        return costs[-1]\n"
          }
        ]
      },
      {
        "id": 5,
        "title": "最长回文子串",
        "slug": "longest-palindromic-substring",
        "level": "MEDIUM",
        "idea": "回文要么有一个正中的字母，要么中间是一条缝。对每个位置都试这两种中心。",
        "cost": "O(n²) 时间，O(1) 空间，不计结果字符串",
        "code": "class Solution:\n    def longestPalindrome(self, s):\n        def bounds(left, right):\n            while left >= 0 and right < len(s) and s[left] == s[right]:\n                left -= 1\n                right += 1\n            return left + 1, right\n\n        start = end = 0\n        for i in range(len(s)):\n            for a, b in (bounds(i, i), bounds(i, i + 1)):\n                if b - a > end - start:\n                    start, end = a, b\n        return s[start:end]\n",
        "structure": "字符串与左右边界下标，只在最后切片一次。",
        "method": "分别从奇数、偶数中心向两边扩",
        "steps": "从 (i,i) 和 (i,i+1) 各尝试一次，左右相同时继续向外走。扩张停下时，回文是 [left+1,right)。比较区间长度并更新答案。",
        "pitfall": "只尝试字母中心会漏掉 abba。指针停止时已经超出有效回文一格，左端要加 1。",
        "plain": "返回字符串中最长的回文连续片段。",
        "example": {
          "input": "s = \"cabbaq\"",
          "output": "\"abba\"",
          "explanation": "中间 abba 正读反读一样，长度为 4；两边再各扩一格会碰到 c 和 q，所以不能更长。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0005.longest-palindromic-substring.html"
      },
      {
        "id": 1143,
        "title": "最长公共子序列",
        "slug": "longest-common-subsequence",
        "level": "MEDIUM",
        "idea": "两个前缀的末字符相同时，从对角状态加一；否则取去掉其中一个末字符的两个状态的较大值。",
        "cost": "O(mn) 时间，O(min(m,n)) 空间",
        "code": "class Solution:\n    def longestCommonSubsequence(self, text1, text2):\n        if len(text1) < len(text2):\n            text1, text2 = text2, text1\n        dp = [0] * (len(text2)+1)\n        for a in text1:\n            diag = 0\n            for j, b in enumerate(text2, 1):\n                above = dp[j]\n                dp[j] = diag+1 if a == b else max(dp[j-1], above)\n                diag = above\n        return dp[-1]\n",
        "structure": "一维数组加 diag，分别保留上方、左方、左上角状态。",
        "method": "按两个字符串的前缀做动态规划",
        "steps": "末字符相同，把较短的两个前缀的公共长度加一；否则取删去其中一边末字符的两个结果中较大者。",
        "pitfall": "覆盖 dp[j] 前先保存旧值，下一列要把它当作左上角。子序列可以跳过字符，不要求连续。",
        "plain": "求两个字符串的最长公共子序列长度，子序列可以跳过字符但保持顺序。",
        "example": {
          "input": "text1 = \"abcd\"；text2 = \"bacd\"",
          "output": "3",
          "explanation": "两个串都能按原顺序挑出 acd，也能挑出 bcd。但 a 和 b 在两边顺序相反，不能把四个字母都留下。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/1143.longest-common-subsequence.html",
        "variants": [
          {
            "title": "二维动态规划：比较两个前缀",
            "idea": "dp[i][j] 表示两个字符串分别取前 i、j 个字符时的答案。同字符接左上角加一，不同时在上方和左方取最大。适合作为滚动数组的入门版。",
            "cost": "O(mn) 时间，O(mn) 空间",
            "code": "class Solution:\n    def longestCommonSubsequence(self, text1, text2):\n        dp = [[0] * (len(text2) + 1) for _ in range(len(text1) + 1)]\n        for i, a in enumerate(text1, 1):\n            for j, b in enumerate(text2, 1):\n                if a == b:\n                    dp[i][j] = 1 + dp[i - 1][j - 1]\n                else:\n                    dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\n        return dp[-1][-1]\n"
          }
        ]
      },
      {
        "id": 72,
        "title": "编辑距离",
        "slug": "edit-distance",
        "level": "MEDIUM",
        "idea": "按两个前缀做动态规划。末字符相同则沿用对角状态，否则取插入、删除、替换前的三个状态中最小者加一。",
        "cost": "O(mn) 时间，O(min(m,n)) 空间",
        "code": "class Solution:\n    def minDistance(self, word1, word2):\n        if len(word1) < len(word2):\n            word1, word2 = word2, word1\n        dp = list(range(len(word2)+1))\n        for i, a in enumerate(word1, 1):\n            diag, dp[0] = dp[0], i\n            for j, b in enumerate(word2, 1):\n                above = dp[j]\n                dp[j] = diag if a == b else 1 + min(diag, above, dp[j-1])\n                diag = above\n        return dp[-1]\n",
        "structure": "一维数组保存前缀间距离，另存即将被覆盖的左上角值。",
        "method": "比较三种最后操作",
        "steps": "字符相同沿用左上角；不同时，在左方、上方、左上角三个状态中取最小再加一，对应插入、删除、替换。",
        "pitfall": "空串变成长度 j 的串需 j 次插入，边界不能全置零。顺序更新时要保留旧的左上状态。",
        "plain": "给你两个单词。一次可以插入一个字母、删掉一个字母，或把一个字母换成另一个。问最少做几次，才能把第一个单词变成第二个。",
        "example": {
          "input": "word1 = \"mint\"；word2 = \"milk\"",
          "output": "2",
          "explanation": "把第三个字母 n 改成 l，再把末尾 t 改成 k。等长而且有两处不同，一次操作解决不了。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0072.edit-distance.html"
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
        "idea": "异或满足相同数相消、与零不变。把全部数异或起来就剩唯一的数。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def singleNumber(self, nums):\n        ans = 0\n        for x in nums:\n            ans ^= x\n        return ans\n",
        "structure": "一个整数累积异或结果。",
        "method": "利用异或的交换律与成对抵消",
        "steps": "从 0 开始与每个数字异或；由于 a⊕a=0 且 a⊕0=a，所有成对元素可抵消，只剩出现一次的值。",
        "pitfall": "题设是其余各出现两次。这个解法不能直接处理其余各出现三次的版本。",
        "plain": "数组中恰有一个数只出现一次，其余数字各出现两次；找出单独的数。",
        "example": {
          "input": "nums = [8, 4, 8, 9, 4]",
          "output": "9",
          "explanation": "8 和 4 都能各自配成一对；9 只有一份。要交的是这个数字，不是它的位置。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0136.single-number.html"
      },
      {
        "id": 169,
        "title": "多数元素",
        "slug": "majority-element",
        "level": "EASY",
        "idea": "用投票抵消成对的不同值。候选票数归零就换候选；多数值无法被所有其他值抵消。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def majorityElement(self, nums):\n        candidate, count = None, 0\n        for x in nums:\n            if count == 0:\n                candidate = x\n            count += 1 if x == candidate else -1\n        return candidate\n",
        "structure": "一个候选值和它剩余的票数。",
        "method": "Boyer–Moore 投票",
        "steps": "票为零时把当前值设为候选；同候选加一，不同则减一，可理解为删掉一对不同元素。严格多数永远不会被全部删完。",
        "pitfall": "票数不是候选在数组中的真实频次。若题目不保证有多数元素，还需二次扫数组验证。",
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
            "idea": "逐个累加出现次数。当某个值的次数超过数组长度的一半时即可返回。容易理解，但要保存不同数字的计数。",
            "cost": "平均 O(n) 时间，O(u) 空间；u 为不同值个数",
            "code": "class Solution:\n    def majorityElement(self, nums):\n        count = {}\n        for number in nums:\n            count[number] = count.get(number, 0) + 1\n            if count[number] > len(nums) // 2:\n                return number\n"
          },
          {
            "title": "排序后取中间值",
            "idea": "占一半以上的数字排序后必然覆盖中间下标。用 sorted 可以保留输入，但会构造副本。",
            "cost": "O(n log n) 时间，O(n) 空间",
            "code": "class Solution:\n    def majorityElement(self, nums):\n        return sorted(nums)[len(nums) // 2]\n"
          }
        ]
      },
      {
        "id": 75,
        "title": "颜色分类",
        "slug": "sort-colors",
        "level": "MEDIUM",
        "idea": "维护左侧 0 区和右侧 2 区。与右端交换得到的新值还未检查，所以交换 2 时不移动扫描指针。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def sortColors(self, nums):\n        l, i, r = 0, 0, len(nums)-1\n        while i <= r:\n            if nums[i] == 0:\n                nums[l], nums[i] = nums[i], nums[l]\n                l += 1\n                i += 1\n            elif nums[i] == 2:\n                nums[r], nums[i] = nums[i], nums[r]\n                r -= 1\n            else:\n                i += 1\n",
        "structure": "原数组和三个指针，维护已确认的 0 区、1 区和 2 区。",
        "method": "荷兰国旗三路划分",
        "steps": "考察 i：0 换向左侧并推进 l、i；1 只推进 i；2 换向右侧并缩小 r，继续检查新换到 i 的数。",
        "pitfall": "遇到 2 时不能直接推进 i，右边换来的可能又是 0 或 2。扫描直到 i>r。",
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
            "idea": "第一趟数清 0、1、2 各有几个；第二趟按顺序写回。比单趟三路划分好写，但不能满足单趟进阶要求。",
            "cost": "O(n) 时间，O(1) 空间",
            "code": "class Solution:\n    def sortColors(self, nums):\n        counts = [0, 0, 0]\n        for value in nums:\n            counts[value] += 1\n        i = 0\n        for value, count in enumerate(counts):\n            for _ in range(count):\n                nums[i] = value\n                i += 1\n"
          }
        ]
      },
      {
        "id": 31,
        "title": "下一个排列",
        "slug": "next-permutation",
        "level": "MEDIUM",
        "idea": "找最右侧能增大的位置，与右侧最小的更大数字交换，再反转右侧降序后缀，使增幅最小。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def nextPermutation(self, nums):\n        i = len(nums)-2\n        while i >= 0 and nums[i] >= nums[i+1]:\n            i -= 1\n        if i >= 0:\n            j = len(nums)-1\n            while nums[j] <= nums[i]:\n                j -= 1\n            nums[i], nums[j] = nums[j], nums[i]\n        l, r = i+1, len(nums)-1\n        while l < r:\n            nums[l], nums[r] = nums[r], nums[l]\n            l += 1\n            r -= 1\n",
        "structure": "原数组和用于定位转折点、交换、反转的下标。",
        "method": "找最靠右的可增位置，使字典序只增加一点",
        "steps": "找第一个从右向左的不降势转折，即 nums[i]<nums[i+1]；用右侧严格大于它的最小值交换，再反转后缀成升序。",
        "pitfall": "找不到转折点说明整个数组已是最大排列，直接全体反转。大于必须严格，重复值不算增大。",
        "plain": "原地把排列改成字典序紧接着的下一种排列；若已最大则回到最小排列。",
        "example": {
          "input": "nums = [2, 4, 1, 3]",
          "output": "nums 被改成 [2, 4, 3, 1]",
          "explanation": "像比较四位数一样按从左到右排序：2431 比 2413 大，是用这四个数字能拼出的、紧挨着它的下一个排列。"
        },
        "codeThinkingUrl": "https://programmercarl.com/hot100/0031.next-permutation.html"
      },
      {
        "id": 287,
        "title": "寻找重复数",
        "slug": "find-the-duplicate-number",
        "level": "MEDIUM",
        "idea": "把下标到 nums[下标] 看成链表指针。从 0 进入的环在重复值处有两个前驱。用快慢指针定位环入口。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def findDuplicate(self, nums):\n        slow = fast = 0\n        while True:\n            slow = nums[slow]\n            fast = nums[nums[fast]]\n            if slow == fast:\n                break\n        entry = 0\n        while entry != slow:\n            entry, slow = nums[entry], nums[slow]\n        return entry\n",
        "structure": "把数组本身当作有向边表，每个位置 i 跳到 nums[i]。",
        "method": "将重复值转化为环入口，再做 Floyd 定位",
        "steps": "从 0 让两指针分别走一步、两步直至相遇；一根回到 0，两根同速前进；再次相遇位置是从 0 进入环的入口。",
        "pitfall": "0 不会被任何节点指到，因此一定在环外。入口同时拥有环内与环外的前驱，这就是重复值；全程不改数组。",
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
            "idea": "若不大于 mid 的数超过 mid 个，1 到 mid 的槽位不够放，重复值在下半；否则去上半找。不改数组，代价是每轮都要扫一遍。",
            "cost": "O(n log n) 时间，O(1) 空间",
            "code": "class Solution:\n    def findDuplicate(self, nums):\n        lo, hi = 1, len(nums) - 1\n        while lo < hi:\n            mid = (lo + hi) // 2\n            count = sum(value <= mid for value in nums)\n            if count > mid:\n                hi = mid\n            else:\n                lo = mid + 1\n        return lo\n"
          }
        ]
      }
    ]
  }
];
