window.HOT100 = [
  {
    "name": "哈希",
    "questions": [
      {
        "id": 1,
        "title": "两数之和",
        "slug": "two-sum",
        "level": "EASY",
        "prompt": "给定整数数组和目标值，返回两个不同位置的下标，使对应的数字相加等于目标值。",
        "idea": "遍历到 x 时，只需查之前有没有 target−x。先查再存，避免同一元素用两次。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def twoSum(self, nums, target):\n        seen = {}\n        for i, x in enumerate(nums):\n            if target - x in seen:\n                return [seen[target - x], i]\n            seen[x] = i\n"
      },
      {
        "id": 49,
        "title": "字母异位词分组",
        "slug": "group-anagrams",
        "level": "MEDIUM",
        "prompt": "把互为字母异位词的字符串放进同一组。",
        "idea": "两个词排序后相同，当且仅当各字符出现次数相同。用排序结果作字典键。",
        "cost": "O(nk log(k+1)) 时间，O(nk) 空间；k 为最大词长",
        "code": "class Solution:\n    def groupAnagrams(self, strs):\n        groups = {}\n        for word in strs:\n            key = ''.join(sorted(word))\n            groups.setdefault(key, []).append(word)\n        return list(groups.values())\n"
      },
      {
        "id": 128,
        "title": "最长连续序列",
        "slug": "longest-consecutive-sequence",
        "level": "MEDIUM",
        "prompt": "在未排序数组中找最长的连续整数序列，元素不必在原数组中相邻。",
        "idea": "去重后只从没有前驱 x−1 的数字出发，沿 x+1 递增。每段只扫描一次。",
        "cost": "平均 O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def longestConsecutive(self, nums):\n        values = set(nums)\n        best = 0\n        for x in values:\n            if x - 1 not in values:\n                end = x\n                while end in values:\n                    end += 1\n                best = max(best, end - x)\n        return best\n"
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
        "prompt": "原地把所有零移到末尾，同时保持非零值的相对顺序。",
        "idea": "写指针指向下一个非零位置。先顺序压紧非零值，再把剩余位置填零。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def moveZeroes(self, nums):\n        write = 0\n        for x in nums:\n            if x != 0:\n                nums[write] = x\n                write += 1\n        for i in range(write, len(nums)):\n            nums[i] = 0\n"
      },
      {
        "id": 11,
        "title": "盛最多水的容器",
        "slug": "container-with-most-water",
        "level": "MEDIUM",
        "prompt": "选两条竖线，使它们与底边围出的容器装水最多。",
        "idea": "容量由较矮的线限制。宽度只能变小，保留矮线不可能得到更优结果，所以每次移动矮的一侧。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def maxArea(self, height):\n        l, r = 0, len(height) - 1\n        best = 0\n        while l < r:\n            best = max(best, (r - l) * min(height[l], height[r]))\n            if height[l] <= height[r]:\n                l += 1\n            else:\n                r -= 1\n        return best\n"
      },
      {
        "id": 15,
        "title": "三数之和",
        "slug": "3sum",
        "level": "MEDIUM",
        "prompt": "返回数组中所有和为零的不同三元组，每组三个元素来自不同下标。",
        "idea": "先排序，固定一个数，剩下用左右指针找补数。固定数和匹配后的指针都要跳过重复值。",
        "cost": "O(n²) 时间，O(n) 排序空间，不计结果",
        "code": "class Solution:\n    def threeSum(self, nums):\n        nums.sort()\n        ans = []\n        for i, x in enumerate(nums):\n            if x > 0:\n                break\n            if i and x == nums[i - 1]:\n                continue\n            l, r = i + 1, len(nums) - 1\n            while l < r:\n                s = x + nums[l] + nums[r]\n                if s < 0:\n                    l += 1\n                elif s > 0:\n                    r -= 1\n                else:\n                    ans.append([x, nums[l], nums[r]])\n                    l += 1\n                    r -= 1\n                    while l < r and nums[l] == nums[l - 1]:\n                        l += 1\n                    while l < r and nums[r] == nums[r + 1]:\n                        r -= 1\n        return ans\n"
      },
      {
        "id": 42,
        "title": "接雨水",
        "slug": "trapping-rain-water",
        "level": "HARD",
        "prompt": "给出宽度均为 1 的柱子高度，求下雨后总积水量。",
        "idea": "用左右指针维护两侧已知最高柱。若左最高不超过右最高，左端当前积水已能由左最高确定，反之亦然。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def trap(self, height):\n        l, r = 0, len(height) - 1\n        lm = rm = water = 0\n        while l <= r:\n            if lm <= rm:\n                lm = max(lm, height[l])\n                water += lm - height[l]\n                l += 1\n            else:\n                rm = max(rm, height[r])\n                water += rm - height[r]\n                r -= 1\n        return water\n"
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
        "prompt": "求字符串中不含重复字符的最长连续片段的长度。",
        "idea": "记录字符最近出现的位置。遇到重复字符时，左端跳到上次位置之后，但不能后退。",
        "cost": "O(n) 时间，O(字符种数) 空间",
        "code": "class Solution:\n    def lengthOfLongestSubstring(self, s):\n        last = {}\n        left = best = 0\n        for right, c in enumerate(s):\n            left = max(left, last.get(c, -1) + 1)\n            last[c] = right\n            best = max(best, right - left + 1)\n        return best\n"
      },
      {
        "id": 438,
        "title": "找到字符串中所有字母异位词",
        "slug": "find-all-anagrams-in-a-string",
        "level": "MEDIUM",
        "prompt": "找出 s 中所有和 p 互为字母异位词的连续片段起点。",
        "idea": "窗口长度固定为 p 的长度。每移动一格只更新入窗和出窗字符，比较 26 项字符计数。",
        "cost": "O(26n+m) 时间，O(26) 空间",
        "code": "class Solution:\n    def findAnagrams(self, s, p):\n        m = len(p)\n        need, window = [0] * 26, [0] * 26\n        for c in p:\n            need[ord(c) - 97] += 1\n        ans = []\n        for i, c in enumerate(s):\n            window[ord(c) - 97] += 1\n            if i >= m:\n                window[ord(s[i - m]) - 97] -= 1\n            if i + 1 >= m and window == need:\n                ans.append(i - m + 1)\n        return ans\n"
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
        "prompt": "统计和恰好为 k 的非空连续子数组个数，数组可含负数。",
        "idea": "当前前缀和为 s 时，每个此前出现的 s−k 都对应一个答案。预先加入空前缀 0。",
        "cost": "平均 O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def subarraySum(self, nums, k):\n        freq = {0: 1}\n        s = ans = 0\n        for x in nums:\n            s += x\n            ans += freq.get(s - k, 0)\n            freq[s] = freq.get(s, 0) + 1\n        return ans\n"
      },
      {
        "id": 239,
        "title": "滑动窗口最大值",
        "slug": "sliding-window-maximum",
        "level": "HARD",
        "prompt": "长度为 k 的窗口依次划过数组，返回每个窗口内的最大值。",
        "idea": "队列保存下标，值从队首到队尾递减。清理过期下标后，较大的新值淘汰更早且不大的候选。",
        "cost": "O(n) 时间，O(k) 空间",
        "code": "class Solution:\n    def maxSlidingWindow(self, nums, k):\n        from collections import deque\n        q, ans = deque(), []\n        for i, x in enumerate(nums):\n            if q and q[0] <= i - k:\n                q.popleft()\n            while q and nums[q[-1]] <= x:\n                q.pop()\n            q.append(i)\n            if i >= k - 1:\n                ans.append(nums[q[0]])\n        return ans\n"
      },
      {
        "id": 76,
        "title": "最小覆盖子串",
        "slug": "minimum-window-substring",
        "level": "HARD",
        "prompt": "找出 s 中覆盖 t 全部字符及其重复次数的最短连续片段，无解返回空串。",
        "idea": "右端扩展直到欠缺数归零，左端收缩到刚好失去覆盖。只在窗口有效时更新答案。",
        "cost": "O(n+m) 时间，O(字符种数) 空间",
        "code": "class Solution:\n    def minWindow(self, s, t):\n        from collections import Counter\n        if not t:\n            return ''\n        need = Counter(t)\n        missing, left = len(t), 0\n        start, size = 0, len(s) + 1\n        for right, c in enumerate(s):\n            if need[c] > 0:\n                missing -= 1\n            need[c] -= 1\n            while missing == 0:\n                if right - left + 1 < size:\n                    start, size = left, right - left + 1\n                d = s[left]\n                need[d] += 1\n                if need[d] > 0:\n                    missing += 1\n                left += 1\n        return s[start:start + size] if size <= len(s) else ''\n"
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
        "prompt": "求非空连续子数组的最大元素和。",
        "idea": "以当前位置结尾的最优和，要么延续上一段，要么从当前值重新开始。用首元素初始化以处理全负数组。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def maxSubArray(self, nums):\n        end = best = nums[0]\n        for i in range(1, len(nums)):\n            x = nums[i]\n            end = max(x, end + x)\n            best = max(best, end)\n        return best\n"
      },
      {
        "id": 56,
        "title": "合并区间",
        "slug": "merge-intervals",
        "level": "MEDIUM",
        "prompt": "合并所有相交的闭区间，返回覆盖范围相同的一组不重叠区间。",
        "idea": "按起点排序。新区间与最后一个结果相交时只扩大右端，否则另起一段。",
        "cost": "O(n log n) 时间，O(n) 排序空间，不计结果",
        "code": "class Solution:\n    def merge(self, intervals):\n        intervals.sort()\n        ans = []\n        for l, r in intervals:\n            if ans and l <= ans[-1][1]:\n                ans[-1][1] = max(ans[-1][1], r)\n            else:\n                ans.append([l, r])\n        return ans\n"
      },
      {
        "id": 189,
        "title": "轮转数组",
        "slug": "rotate-array",
        "level": "MEDIUM",
        "prompt": "将非空数组原地向右循环移动 k 位。",
        "idea": "把 k 对长度取模。整体反转把尾段移到前面，再分别反转前后两段恢复段内顺序。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def rotate(self, nums, k):\n        n = len(nums)\n        k %= n\n        def reverse(l, r):\n            while l < r:\n                nums[l], nums[r] = nums[r], nums[l]\n                l += 1\n                r -= 1\n        reverse(0, n - 1)\n        reverse(0, k - 1)\n        reverse(k, n - 1)\n"
      },
      {
        "id": 238,
        "title": "除了自身以外数组的乘积",
        "slug": "product-of-array-except-self",
        "level": "MEDIUM",
        "prompt": "对每个位置求其余元素的乘积，不能使用除法，要求线性时间。",
        "idea": "第一遍把左侧乘积写入结果；第二遍从右向左，用一个变量记录右侧乘积并乘入。",
        "cost": "O(n) 时间，O(1) 空间，不计结果",
        "code": "class Solution:\n    def productExceptSelf(self, nums):\n        ans = [1] * len(nums)\n        left = right = 1\n        for i, x in enumerate(nums):\n            ans[i] = left\n            left *= x\n        for i in range(len(nums) - 1, -1, -1):\n            ans[i] *= right\n            right *= nums[i]\n        return ans\n"
      },
      {
        "id": 41,
        "title": "缺失的第一个正数",
        "slug": "first-missing-positive",
        "level": "HARD",
        "prompt": "求无序数组里缺失的最小正整数，要求线性时间和常量额外空间。",
        "idea": "答案在 1 到 n+1。把范围内的 x 交换到 x−1 下标；目标位置已有 x 时停止。第一个不匹配的位置就是答案。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def firstMissingPositive(self, nums):\n        n = len(nums)\n        for i in range(n):\n            while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:\n                j = nums[i] - 1\n                nums[i], nums[j] = nums[j], nums[i]\n        for i, x in enumerate(nums, 1):\n            if i != x:\n                return i\n        return n + 1\n"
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
        "prompt": "若矩阵某个值为零，将它所在的行和列原地全部置零。",
        "idea": "先单独记首行和首列是否含零。其余位置用首行、首列做标记，最后再处理首行首列。",
        "cost": "O(mn) 时间，O(1) 空间",
        "code": "class Solution:\n    def setZeroes(self, matrix):\n        m, n = len(matrix), len(matrix[0])\n        row = any(x == 0 for x in matrix[0])\n        col = any(r[0] == 0 for r in matrix)\n        for i in range(1, m):\n            for j in range(1, n):\n                if matrix[i][j] == 0:\n                    matrix[i][0] = matrix[0][j] = 0\n        for i in range(1, m):\n            for j in range(1, n):\n                if matrix[i][0] == 0 or matrix[0][j] == 0:\n                    matrix[i][j] = 0\n        if row:\n            for j in range(n):\n                matrix[0][j] = 0\n        if col:\n            for i in range(m):\n                matrix[i][0] = 0\n"
      },
      {
        "id": 54,
        "title": "螺旋矩阵",
        "slug": "spiral-matrix",
        "level": "MEDIUM",
        "prompt": "从矩阵左上角出发，按顺时针螺旋顺序返回所有元素。",
        "idea": "维护四条边界，按上、右、下、左收缩。遍历下边和左边前检查边界，避免最后一行或列重复。",
        "cost": "O(mn) 时间，O(1) 空间，不计结果",
        "code": "class Solution:\n    def spiralOrder(self, matrix):\n        t, b, l, r = 0, len(matrix) - 1, 0, len(matrix[0]) - 1\n        ans = []\n        while t <= b and l <= r:\n            for j in range(l, r + 1):\n                ans.append(matrix[t][j])\n            t += 1\n            for i in range(t, b + 1):\n                ans.append(matrix[i][r])\n            r -= 1\n            if t <= b:\n                for j in range(r, l - 1, -1):\n                    ans.append(matrix[b][j])\n                b -= 1\n            if l <= r:\n                for i in range(b, t - 1, -1):\n                    ans.append(matrix[i][l])\n                l += 1\n        return ans\n"
      },
      {
        "id": 48,
        "title": "旋转图像",
        "slug": "rotate-image",
        "level": "MEDIUM",
        "prompt": "把方阵原地顺时针旋转 90 度。",
        "idea": "先沿主对角线转置，再翻转每行。原坐标 (i,j) 就会变成 (j,n−1−i)。",
        "cost": "O(n²) 时间，O(1) 空间",
        "code": "class Solution:\n    def rotate(self, matrix):\n        for i in range(len(matrix)):\n            for j in range(i):\n                matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]\n        for row in matrix:\n            row.reverse()\n"
      },
      {
        "id": 240,
        "title": "搜索二维矩阵 II",
        "slug": "search-a-2d-matrix-ii",
        "level": "MEDIUM",
        "prompt": "在每行、每列都升序的矩阵里判断目标值是否存在。",
        "idea": "从右上角开始。当前数太大就排除该列，太小就排除该行。",
        "cost": "O(m+n) 时间，O(1) 空间",
        "code": "class Solution:\n    def searchMatrix(self, matrix, target):\n        i, j = 0, len(matrix[0]) - 1\n        while i < len(matrix) and j >= 0:\n            x = matrix[i][j]\n            if x == target:\n                return True\n            if x > target:\n                j -= 1\n            else:\n                i += 1\n        return False\n"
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
        "prompt": "找出两条单链表共享的第一个节点；没有交点返回 None。",
        "idea": "两指针走完各自链表后交换起点，走过同样长度后，要么在公共尾部相遇，要么同时到空。",
        "cost": "O(m+n) 时间，O(1) 空间",
        "code": "class Solution:\n    def getIntersectionNode(self, headA, headB):\n        a, b = headA, headB\n        while a is not b:\n            a = headB if a is None else a.next\n            b = headA if b is None else b.next\n        return a\n"
      },
      {
        "id": 206,
        "title": "反转链表",
        "slug": "reverse-linked-list",
        "level": "EASY",
        "prompt": "反转单链表并返回新头节点。",
        "idea": "逐个反转 next；改指针之前先保存未处理部分的入口。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def reverseList(self, head):\n        prev = None\n        while head:\n            nxt = head.next\n            head.next = prev\n            prev, head = head, nxt\n        return prev\n"
      },
      {
        "id": 234,
        "title": "回文链表",
        "slug": "palindrome-linked-list",
        "level": "EASY",
        "prompt": "判断链表的值从前往后和从后往前读是否相同。",
        "idea": "慢指针找前半尾部，反转后半比较对应值。比较完再反转一次，恢复原链表。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def isPalindrome(self, head):\n        if not head:\n            return True\n        def reverse(node):\n            prev = None\n            while node:\n                nxt = node.next\n                node.next = prev\n                prev, node = node, nxt\n            return prev\n        slow = fast = head\n        while fast.next and fast.next.next:\n            slow, fast = slow.next, fast.next.next\n        second = reverse(slow.next)\n        a, b, same = head, second, True\n        while b:\n            if a.val != b.val:\n                same = False\n                break\n            a, b = a.next, b.next\n        slow.next = reverse(second)\n        return same\n"
      },
      {
        "id": 141,
        "title": "环形链表",
        "slug": "linked-list-cycle",
        "level": "EASY",
        "prompt": "判断顺着链表的 next 走是否会重复到达同一节点。",
        "idea": "快指针每次走两步，慢指针走一步。有环时两者终会相遇；无环时快指针先走到尾端。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def hasCycle(self, head):\n        slow = fast = head\n        while fast and fast.next:\n            slow, fast = slow.next, fast.next.next\n            if slow is fast:\n                return True\n        return False\n"
      },
      {
        "id": 142,
        "title": "环形链表 II",
        "slug": "linked-list-cycle-ii",
        "level": "MEDIUM",
        "prompt": "若链表有环，返回进入环的第一个节点；否则返回 None。",
        "idea": "快慢指针相遇后，把一根放回头部，两根每次各走一步。相遇时慢指针走过的总距离是环长的倍数，因此再次相遇处是入口。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def detectCycle(self, head):\n        slow = fast = head\n        while fast and fast.next:\n            slow, fast = slow.next, fast.next.next\n            if slow is fast:\n                while head is not slow:\n                    head, slow = head.next, slow.next\n                return head\n        return None\n"
      },
      {
        "id": 21,
        "title": "合并两个有序链表",
        "slug": "merge-two-sorted-lists",
        "level": "EASY",
        "prompt": "把两条升序链表合成一条升序链表。",
        "idea": "每次把两条链表头中较小的节点接上。只剩一条时，直接接上它的全部剩余节点。",
        "cost": "O(m+n) 时间，O(1) 空间",
        "code": "class Solution:\n    def mergeTwoLists(self, list1, list2):\n        dummy = tail = ListNode(0)\n        while list1 and list2:\n            if list1.val <= list2.val:\n                tail.next, list1 = list1, list1.next\n            else:\n                tail.next, list2 = list2, list2.next\n            tail = tail.next\n        tail.next = list1 or list2\n        return dummy.next\n"
      },
      {
        "id": 2,
        "title": "两数相加",
        "slug": "add-two-numbers",
        "level": "MEDIUM",
        "prompt": "两条链表按个位到高位存储两个非负整数；用同样格式返回它们的和。",
        "idea": "逐位加两个节点及进位，用 divmod 拆出新进位和当前位。节点耗尽后仍需处理进位。",
        "cost": "O(m+n) 时间，O(1) 空间，不计新链表",
        "code": "class Solution:\n    def addTwoNumbers(self, l1, l2):\n        dummy = tail = ListNode(0)\n        carry = 0\n        while l1 or l2 or carry:\n            total = carry\n            if l1:\n                total += l1.val\n                l1 = l1.next\n            if l2:\n                total += l2.val\n                l2 = l2.next\n            carry, digit = divmod(total, 10)\n            tail.next = ListNode(digit)\n            tail = tail.next\n        return dummy.next\n"
      },
      {
        "id": 19,
        "title": "删除链表的倒数第 N 个结点",
        "slug": "remove-nth-node-from-end-of-list",
        "level": "MEDIUM",
        "prompt": "删除链表倒数第 n 个节点并返回头。",
        "idea": "从哑节点出发先拉开 n 步，再同步移动到快指针位于尾节点；慢指针的下一个就是待删节点。",
        "cost": "O(链表长度) 时间，O(1) 空间",
        "code": "class Solution:\n    def removeNthFromEnd(self, head, n):\n        dummy = ListNode(0, head)\n        slow = fast = dummy\n        for _ in range(n):\n            fast = fast.next\n        while fast.next:\n            slow, fast = slow.next, fast.next\n        slow.next = slow.next.next\n        return dummy.next\n"
      },
      {
        "id": 24,
        "title": "两两交换链表中的节点",
        "slug": "swap-nodes-in-pairs",
        "level": "MEDIUM",
        "prompt": "每两个相邻节点交换位置，末尾落单的节点保留。",
        "idea": "设前驱后面是 a→b，把连接改为前驱→b→a→下一组，再以 a 为前驱。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def swapPairs(self, head):\n        dummy = prev = ListNode(0, head)\n        while prev.next and prev.next.next:\n            a, b = prev.next, prev.next.next\n            a.next = b.next\n            b.next = a\n            prev.next = b\n            prev = a\n        return dummy.next\n"
      },
      {
        "id": 25,
        "title": "K 个一组翻转链表",
        "slug": "reverse-nodes-in-k-group",
        "level": "HARD",
        "prompt": "每 k 个节点翻转一次，不足 k 个的末尾节点保持原顺序。",
        "idea": "先探测整组是否存在。反转时把下一组起点当初始前驱，接好两端后继续处理。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def reverseKGroup(self, head, k):\n        dummy = before = ListNode(0, head)\n        while True:\n            end = before\n            for _ in range(k):\n                end = end.next\n                if end is None:\n                    return dummy.next\n            after, first = end.next, before.next\n            prev, cur = after, first\n            while cur is not after:\n                nxt = cur.next\n                cur.next = prev\n                prev, cur = cur, nxt\n            before.next = end\n            before = first\n"
      },
      {
        "id": 138,
        "title": "随机链表的复制",
        "slug": "copy-list-with-random-pointer",
        "level": "MEDIUM",
        "prompt": "深复制带 next 和 random 指针的链表，新链表的指针不能指回旧节点。",
        "idea": "第一遍建立旧节点到新节点的映射，第二遍按映射复原两种指针。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def copyRandomList(self, head):\n        copies = {None: None}\n        cur = head\n        while cur:\n            copies[cur] = Node(cur.val)\n            cur = cur.next\n        cur = head\n        while cur:\n            copies[cur].next = copies[cur.next]\n            copies[cur].random = copies[cur.random]\n            cur = cur.next\n        return copies[head]\n"
      },
      {
        "id": 148,
        "title": "排序链表",
        "slug": "sort-list",
        "level": "MEDIUM",
        "prompt": "把单链表按节点值升序排序。",
        "idea": "自底向上归并：每次切出两个长度至多 width 的有序段，依次归并接回；每轮把 width 加倍。",
        "cost": "O(n log n) 时间，O(1) 空间",
        "code": "class Solution:\n    def sortList(self, head):\n        n, cur = 0, head\n        while cur:\n            n += 1\n            cur = cur.next\n        def cut(node, size):\n            if not node:\n                return None\n            for _ in range(size - 1):\n                if not node.next:\n                    break\n                node = node.next\n            rest = node.next\n            node.next = None\n            return rest\n        dummy, width = ListNode(0, head), 1\n        while width < n:\n            tail, cur = dummy, dummy.next\n            while cur:\n                a = cur\n                b = cut(a, width)\n                cur = cut(b, width)\n                while a and b:\n                    if a.val <= b.val:\n                        tail.next, a = a, a.next\n                    else:\n                        tail.next, b = b, b.next\n                    tail = tail.next\n                tail.next = a or b\n                while tail.next:\n                    tail = tail.next\n            width *= 2\n        return dummy.next\n"
      },
      {
        "id": 23,
        "title": "合并 K 个升序链表",
        "slug": "merge-k-sorted-lists",
        "level": "HARD",
        "prompt": "将 k 条升序链表合并为一条升序链表。",
        "idea": "最小堆维护各链当前头节点。弹出最小节点后只把它的后继放入堆；链下标用来打破同值比较。",
        "cost": "O(k+N log(k+1)) 时间，O(k) 空间；N 为节点总数",
        "code": "class Solution:\n    def mergeKLists(self, lists):\n        from heapq import heapify, heappop, heappush\n        heap = [(node.val, i, node) for i, node in enumerate(lists) if node]\n        heapify(heap)\n        dummy = tail = ListNode(0)\n        while heap:\n            _, i, node = heappop(heap)\n            if node.next:\n                heappush(heap, (node.next.val, i, node.next))\n            tail.next = node\n            tail = node\n        return dummy.next\n"
      },
      {
        "id": 146,
        "title": "LRU 缓存",
        "slug": "lru-cache",
        "level": "MEDIUM",
        "prompt": "实现固定容量的缓存。读取或写入会刷新使用顺序，容量不足时淘汰最久没用的键。",
        "idea": "用有序字典同时支持按键查询和调整顺序；右端是最新，满时弹出左端。",
        "cost": "每次平均 O(1) 时间，O(capacity) 空间",
        "code": "from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.data = OrderedDict()\n\n    def get(self, key):\n        if key not in self.data:\n            return -1\n        self.data.move_to_end(key)\n        return self.data[key]\n\n    def put(self, key, value):\n        self.data[key] = value\n        self.data.move_to_end(key)\n        if len(self.data) > self.capacity:\n            self.data.popitem(last=False)\n"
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
        "prompt": "按左子树、根节点、右子树的顺序返回二叉树节点值。",
        "idea": "沿左链把节点压栈。弹出时访问节点，然后转去它的右子树。",
        "cost": "O(n) 时间，O(h) 空间，不计结果",
        "code": "class Solution:\n    def inorderTraversal(self, root):\n        ans, stack = [], []\n        while root or stack:\n            while root:\n                stack.append(root)\n                root = root.left\n            root = stack.pop()\n            ans.append(root.val)\n            root = root.right\n        return ans\n"
      },
      {
        "id": 104,
        "title": "二叉树的最大深度",
        "slug": "maximum-depth-of-binary-tree",
        "level": "EASY",
        "prompt": "求二叉树从根到最深叶子的节点数；空树深度为零。",
        "idea": "用栈显式记录节点和深度，孩子的深度比父节点大一。",
        "cost": "O(n) 时间，O(h) 空间",
        "code": "class Solution:\n    def maxDepth(self, root):\n        stack = [(root, 1)] if root else []\n        best = 0\n        while stack:\n            node, depth = stack.pop()\n            best = max(best, depth)\n            if node.left:\n                stack.append((node.left, depth + 1))\n            if node.right:\n                stack.append((node.right, depth + 1))\n        return best\n"
      },
      {
        "id": 226,
        "title": "翻转二叉树",
        "slug": "invert-binary-tree",
        "level": "EASY",
        "prompt": "将二叉树变成它的镜像并返回根节点。",
        "idea": "遍历每个非空节点，交换它的左右子树。",
        "cost": "O(n) 时间，O(h) 空间",
        "code": "class Solution:\n    def invertTree(self, root):\n        stack = [root] if root else []\n        while stack:\n            node = stack.pop()\n            node.left, node.right = node.right, node.left\n            if node.left:\n                stack.append(node.left)\n            if node.right:\n                stack.append(node.right)\n        return root\n"
      },
      {
        "id": 101,
        "title": "对称二叉树",
        "slug": "symmetric-tree",
        "level": "EASY",
        "prompt": "检查二叉树是否关于根节点所在的中轴对称。",
        "idea": "成对比较镜像位置：值须一致，而且左对右、右对左都必须成对对称。",
        "cost": "O(n) 时间，O(h) 空间",
        "code": "class Solution:\n    def isSymmetric(self, root):\n        if not root:\n            return True\n        stack = [(root.left, root.right)]\n        while stack:\n            a, b = stack.pop()\n            if a is None or b is None:\n                if a is not b:\n                    return False\n            else:\n                if a.val != b.val:\n                    return False\n                stack.extend([(a.left, b.right), (a.right, b.left)])\n        return True\n"
      },
      {
        "id": 543,
        "title": "二叉树的直径",
        "slug": "diameter-of-binary-tree",
        "level": "EASY",
        "prompt": "求二叉树任意两节点之间最长路径经过的边数。",
        "idea": "后序计算每个节点的高度。经过它的最长路径边数等于两棵子树的高度之和。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def diameterOfBinaryTree(self, root):\n        best, height = 0, {None: 0}\n        stack = [(root, False)] if root else []\n        while stack:\n            node, done = stack.pop()\n            if done:\n                l, r = height[node.left], height[node.right]\n                best = max(best, l + r)\n                height[node] = 1 + max(l, r)\n            else:\n                stack.append((node, True))\n                for child in (node.left, node.right):\n                    if child:\n                        stack.append((child, False))\n        return best\n"
      },
      {
        "id": 102,
        "title": "二叉树的层序遍历",
        "slug": "binary-tree-level-order-traversal",
        "level": "MEDIUM",
        "prompt": "从根开始逐层返回节点值，同层按从左到右排列。",
        "idea": "队列中每轮开头的长度就是这一层的节点数；处理固定数量后再开始下一层。",
        "cost": "O(n) 时间，O(w) 空间，不计结果；w 为最大层宽",
        "code": "class Solution:\n    def levelOrder(self, root):\n        from collections import deque\n        q = deque([root] if root else [])\n        ans = []\n        while q:\n            row = []\n            for _ in range(len(q)):\n                node = q.popleft()\n                row.append(node.val)\n                if node.left:\n                    q.append(node.left)\n                if node.right:\n                    q.append(node.right)\n            ans.append(row)\n        return ans\n"
      },
      {
        "id": 108,
        "title": "将有序数组转换为二叉搜索树",
        "slug": "convert-sorted-array-to-binary-search-tree",
        "level": "EASY",
        "prompt": "把升序数组转换为高度平衡的二叉搜索树。",
        "idea": "取中点为根，把左右半段递归建成左右子树。用下标避免复制切片。",
        "cost": "O(n) 时间，O(log n) 栈空间，不计新树",
        "code": "class Solution:\n    def sortedArrayToBST(self, nums):\n        def build(l, r):\n            if l >= r:\n                return None\n            m = (l + r) // 2\n            return TreeNode(nums[m], build(l, m), build(m + 1, r))\n        return build(0, len(nums))\n"
      },
      {
        "id": 98,
        "title": "验证二叉搜索树",
        "slug": "validate-binary-search-tree",
        "level": "MEDIUM",
        "prompt": "判断整棵树是否满足二叉搜索树的严格大小关系。",
        "idea": "合法搜索树的中序序列必须严格递增。用栈中序遍历，比较当前值与上一个值。",
        "cost": "O(n) 时间，O(h) 空间",
        "code": "class Solution:\n    def isValidBST(self, root):\n        stack, last = [], float('-inf')\n        while stack or root:\n            while root:\n                stack.append(root)\n                root = root.left\n            root = stack.pop()\n            if root.val <= last:\n                return False\n            last = root.val\n            root = root.right\n        return True\n"
      },
      {
        "id": 230,
        "title": "二叉搜索树中第 K 小的元素",
        "slug": "kth-smallest-element-in-a-bst",
        "level": "MEDIUM",
        "prompt": "求二叉搜索树中按升序排列的第 k 个节点值。",
        "idea": "中序遍历按升序产生节点；弹出一个节点就把 k 减一，减到零时返回。",
        "cost": "O(h+k) 时间，O(h) 空间",
        "code": "class Solution:\n    def kthSmallest(self, root, k):\n        stack = []\n        while stack or root:\n            while root:\n                stack.append(root)\n                root = root.left\n            root = stack.pop()\n            k -= 1\n            if k == 0:\n                return root.val\n            root = root.right\n"
      },
      {
        "id": 199,
        "title": "二叉树的右视图",
        "slug": "binary-tree-right-side-view",
        "level": "MEDIUM",
        "prompt": "返回从二叉树右边能看到的节点，按从上到下排列。",
        "idea": "逐层从左到右遍历。每轮处理完后，刚处理的最后一个节点就是该层最靠右的节点。",
        "cost": "O(n) 时间，O(w) 空间，不计结果",
        "code": "class Solution:\n    def rightSideView(self, root):\n        from collections import deque\n        q = deque([root] if root else [])\n        ans = []\n        while q:\n            for _ in range(len(q)):\n                node = q.popleft()\n                if node.left:\n                    q.append(node.left)\n                if node.right:\n                    q.append(node.right)\n            ans.append(node.val)\n        return ans\n"
      },
      {
        "id": 114,
        "title": "二叉树展开为链表",
        "slug": "flatten-binary-tree-to-linked-list",
        "level": "MEDIUM",
        "prompt": "原地把二叉树展开成沿右指针行进的单链，顺序与先序遍历一致，左指针全部清空。",
        "idea": "若有左子树，把原右子树接到左子树的最右端，再把左子树移到右边。接着沿右链继续。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def flatten(self, root):\n        while root:\n            if root.left:\n                tail = root.left\n                while tail.right:\n                    tail = tail.right\n                tail.right = root.right\n                root.right, root.left = root.left, None\n            root = root.right\n"
      },
      {
        "id": 105,
        "title": "从前序与中序遍历序列构造二叉树",
        "slug": "construct-binary-tree-from-preorder-and-inorder-traversal",
        "level": "MEDIUM",
        "prompt": "给定不含重复值的先序和中序遍历结果，还原二叉树。",
        "idea": "先序决定新节点，栈顶若等于下一个中序值，说明其左侧已处理，应出栈。连续出栈后接到最后出栈节点的右边；否则接到栈顶的左边。",
        "cost": "O(n) 时间，O(h) 空间，不计新树",
        "code": "class Solution:\n    def buildTree(self, preorder, inorder):\n        if not preorder:\n            return None\n        root = TreeNode(preorder[0])\n        stack, j = [root], 0\n        for i in range(1, len(preorder)):\n            child = TreeNode(preorder[i])\n            parent = stack[-1]\n            if parent.val != inorder[j]:\n                parent.left = child\n            else:\n                while stack and stack[-1].val == inorder[j]:\n                    parent = stack.pop()\n                    j += 1\n                parent.right = child\n            stack.append(child)\n        return root\n"
      },
      {
        "id": 437,
        "title": "路径总和 III",
        "slug": "path-sum-iii",
        "level": "MEDIUM",
        "prompt": "统计向下走且节点值总和等于目标的路径，路径可从任意节点开始或结束。",
        "idea": "沿当前祖先链维护前缀和频次；进入时匹配 s−target，离开时撤销当前前缀，防止不同分支混用。",
        "cost": "平均 O(n) 时间，O(h) 空间",
        "code": "class Solution:\n    def pathSum(self, root, targetSum):\n        freq, count = {0: 1}, 0\n        stack = [(root, 0, False)] if root else []\n        while stack:\n            node, s, done = stack.pop()\n            if done:\n                freq[s] -= 1\n                if freq[s] == 0:\n                    del freq[s]\n            else:\n                s += node.val\n                count += freq.get(s - targetSum, 0)\n                freq[s] = freq.get(s, 0) + 1\n                stack.append((node, s, True))\n                for child in (node.left, node.right):\n                    if child:\n                        stack.append((child, s, False))\n        return count\n"
      },
      {
        "id": 236,
        "title": "二叉树的最近公共祖先",
        "slug": "lowest-common-ancestor-of-a-binary-tree",
        "level": "MEDIUM",
        "prompt": "找出给定两个节点的最近公共祖先，节点可以是它自己的祖先。",
        "idea": "遍历时保存父指针。从 p 向上记录祖先，再从 q 向上走到第一个已记录节点。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def lowestCommonAncestor(self, root, p, q):\n        parent, stack = {root: None}, [root]\n        while p not in parent or q not in parent:\n            node = stack.pop()\n            for child in (node.left, node.right):\n                if child:\n                    parent[child] = node\n                    stack.append(child)\n        ancestors = set()\n        while p:\n            ancestors.add(p)\n            p = parent[p]\n        while q not in ancestors:\n            q = parent[q]\n        return q\n"
      },
      {
        "id": 124,
        "title": "二叉树中的最大路径和",
        "slug": "binary-tree-maximum-path-sum",
        "level": "HARD",
        "prompt": "求二叉树中任意非空简单路径的最大节点值和。",
        "idea": "后序计算每个节点能向父节点贡献的单边最大和。全局答案可以同时取左右正贡献，但上传时只能选一边。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def maxPathSum(self, root):\n        best, gain = float('-inf'), {None: 0}\n        stack = [(root, False)]\n        while stack:\n            node, done = stack.pop()\n            if done:\n                l, r = max(0, gain[node.left]), max(0, gain[node.right])\n                best = max(best, node.val + l + r)\n                gain[node] = node.val + max(l, r)\n            else:\n                stack.append((node, True))\n                for child in (node.left, node.right):\n                    if child:\n                        stack.append((child, False))\n        return best\n"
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
        "prompt": "统计由上下左右相邻陆地组成的岛屿数。",
        "idea": "每遇到未访问的陆地，就发现一座新岛。用栈把相连陆地全部标记，防止重复计数；本实现修改原网格。",
        "cost": "O(mn) 时间，O(mn) 空间",
        "code": "class Solution:\n    def numIslands(self, grid):\n        m, n = len(grid), len(grid[0])\n        count = 0\n        for i in range(m):\n            for j in range(n):\n                if grid[i][j] != '1':\n                    continue\n                count += 1\n                grid[i][j] = '0'\n                stack = [(i, j)]\n                while stack:\n                    r, c = stack.pop()\n                    for x, y in ((r-1,c),(r+1,c),(r,c-1),(r,c+1)):\n                        if 0 <= x < m and 0 <= y < n and grid[x][y] == '1':\n                            grid[x][y] = '0'\n                            stack.append((x, y))\n        return count\n"
      },
      {
        "id": 994,
        "title": "腐烂的橘子",
        "slug": "rotting-oranges",
        "level": "MEDIUM",
        "prompt": "腐烂橘子每分钟感染相邻的新鲜橘子，求全部腐烂所需时间；无法全部感染返回 −1。",
        "idea": "所有腐烂橘子同时入队做广度优先搜索。每层经过一分钟，在入队时标记并减少新鲜计数。",
        "cost": "O(mn) 时间，O(mn) 空间",
        "code": "class Solution:\n    def orangesRotting(self, grid):\n        from collections import deque\n        m, n = len(grid), len(grid[0])\n        q, fresh = deque(), 0\n        for i in range(m):\n            for j in range(n):\n                if grid[i][j] == 2:\n                    q.append((i, j))\n                elif grid[i][j] == 1:\n                    fresh += 1\n        minutes = 0\n        while q and fresh:\n            minutes += 1\n            for _ in range(len(q)):\n                r, c = q.popleft()\n                for x, y in ((r-1,c),(r+1,c),(r,c-1),(r,c+1)):\n                    if 0 <= x < m and 0 <= y < n and grid[x][y] == 1:\n                        grid[x][y] = 2\n                        fresh -= 1\n                        q.append((x, y))\n        return minutes if fresh == 0 else -1\n"
      },
      {
        "id": 207,
        "title": "课程表",
        "slug": "course-schedule",
        "level": "MEDIUM",
        "prompt": "课程间存在先修关系，判断是否能修完所有课程。",
        "idea": "从入度为零的课开始，每修完一门就解除它对后续课的限制。如果仍剩课程，说明存在环。",
        "cost": "O(V+E) 时间，O(V+E) 空间",
        "code": "class Solution:\n    def canFinish(self, numCourses, prerequisites):\n        from collections import deque\n        graph = [[] for _ in range(numCourses)]\n        degree = [0] * numCourses\n        for course, pre in prerequisites:\n            graph[pre].append(course)\n            degree[course] += 1\n        q = deque(i for i, d in enumerate(degree) if d == 0)\n        done = 0\n        while q:\n            pre = q.popleft()\n            done += 1\n            for course in graph[pre]:\n                degree[course] -= 1\n                if degree[course] == 0:\n                    q.append(course)\n        return done == numCourses\n"
      },
      {
        "id": 208,
        "title": "实现 Trie (前缀树)",
        "slug": "implement-trie-prefix-tree",
        "level": "MEDIUM",
        "prompt": "实现前缀树，支持插入字符串、查询完整单词和查询前缀。",
        "idea": "每层字典代表当前前缀的后续字符。完整单词额外标记结束；只查前缀时无需结束标记。",
        "cost": "每次 O(k) 时间；总空间至多 O(插入字符总数)",
        "code": "class Trie:\n    def __init__(self):\n        self.root = {}\n\n    def insert(self, word):\n        node = self.root\n        for c in word:\n            node = node.setdefault(c, {})\n        node[None] = True\n\n    def _find(self, text):\n        node = self.root\n        for c in text:\n            if c not in node:\n                return None\n            node = node[c]\n        return node\n\n    def search(self, word):\n        node = self._find(word)\n        return node is not None and None in node\n\n    def startsWith(self, prefix):\n        return self._find(prefix) is not None\n"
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
        "prompt": "返回数组中互不相同的数字的所有全排列。",
        "idea": "递归固定当前位置：把每个剩余候选交换到当前位置，完成递归后交换回来。",
        "cost": "O(n·n!) 时间，O(n) 栈空间，不计结果",
        "code": "class Solution:\n    def permute(self, nums):\n        ans = []\n        def dfs(i):\n            if i == len(nums):\n                ans.append(nums[:])\n                return\n            for j in range(i, len(nums)):\n                nums[i], nums[j] = nums[j], nums[i]\n                dfs(i + 1)\n                nums[i], nums[j] = nums[j], nums[i]\n        dfs(0)\n        return ans\n"
      },
      {
        "id": 78,
        "title": "子集",
        "slug": "subsets",
        "level": "MEDIUM",
        "prompt": "返回互不相同元素组成的数组的所有子集，包括空集。",
        "idea": "初始只有空集。每读到一个新元素，给已有的每个子集添加该元素，就生成所有包含它的新子集。",
        "cost": "O(n·2ⁿ) 时间和结果空间",
        "code": "class Solution:\n    def subsets(self, nums):\n        ans = [[]]\n        for x in nums:\n            for i in range(len(ans)):\n                ans.append(ans[i] + [x])\n        return ans\n"
      },
      {
        "id": 17,
        "title": "电话号码的字母组合",
        "slug": "letter-combinations-of-a-phone-number",
        "level": "MEDIUM",
        "prompt": "给定由 2 到 9 组成的数字串，返回电话按键对应字母的所有组合；空串返回空列表。",
        "idea": "每处理一个数字，把它对应的每个字母接到已有组合结尾。",
        "cost": "O(k·4ᵏ) 时间及最坏空间；k 为数字串长度",
        "code": "class Solution:\n    def letterCombinations(self, digits):\n        if not digits:\n            return []\n        keys = ('abc','def','ghi','jkl','mno','pqrs','tuv','wxyz')\n        ans = ['']\n        for d in digits:\n            ans = [s + c for s in ans for c in keys[int(d) - 2]]\n        return ans\n"
      },
      {
        "id": 39,
        "title": "组合总和",
        "slug": "combination-sum",
        "level": "MEDIUM",
        "prompt": "从不重复的正整数候选中选若干数凑成目标，每个数可用多次，返回不重复组合。",
        "idea": "排序后按不降的候选下标选择；递归保留当前下标以允许重复。若候选超过剩余目标，后续都可跳过。",
        "cost": "搜索结点数乘以候选遍历与输出开销；递归深度至多 target/min(candidates)",
        "code": "class Solution:\n    def combinationSum(self, candidates, target):\n        nums = sorted(candidates)\n        path, ans = [], []\n        def dfs(start, left):\n            if left == 0:\n                ans.append(path[:])\n                return\n            for i in range(start, len(nums)):\n                if nums[i] > left:\n                    break\n                path.append(nums[i])\n                dfs(i, left - nums[i])\n                path.pop()\n        dfs(0, target)\n        return ans\n"
      },
      {
        "id": 22,
        "title": "括号生成",
        "slug": "generate-parentheses",
        "level": "MEDIUM",
        "prompt": "生成由 n 对括号构成的所有合法字符串。",
        "idea": "左括号未用完就能添加；只有已放的右括号少于左括号时才能加右括号。",
        "cost": "O(n·Cₙ) 时间，O(n) 空间，不计结果；Cₙ 是第 n 个卡特兰数",
        "code": "class Solution:\n    def generateParenthesis(self, n):\n        ans, path = [], []\n        def dfs(l, r):\n            if r == n:\n                ans.append(''.join(path))\n                return\n            if l < n:\n                path.append('(')\n                dfs(l + 1, r)\n                path.pop()\n            if r < l:\n                path.append(')')\n                dfs(l, r + 1)\n                path.pop()\n        dfs(0, 0)\n        return ans\n"
      },
      {
        "id": 79,
        "title": "单词搜索",
        "slug": "word-search",
        "level": "MEDIUM",
        "prompt": "判断网格能否沿上下左右相邻格拼出给定单词，同一格不能重复使用。",
        "idea": "从匹配首字母的位置出发。搜索时暂时标记当前格，返回前恢复，供其他路线使用。",
        "cost": "O(mn·4·3^(L−1)) 时间，O(L) 空间",
        "code": "class Solution:\n    def exist(self, board, word):\n        m, n = len(board), len(board[0])\n        def dfs(i, j, k):\n            if not (0 <= i < m and 0 <= j < n) or board[i][j] != word[k]:\n                return False\n            if k == len(word) - 1:\n                return True\n            old = board[i][j]\n            board[i][j] = None\n            found = (dfs(i+1,j,k+1) or dfs(i-1,j,k+1)\n                     or dfs(i,j+1,k+1) or dfs(i,j-1,k+1))\n            board[i][j] = old\n            return found\n        return any(dfs(i, j, 0) for i in range(m) for j in range(n))\n"
      },
      {
        "id": 131,
        "title": "分割回文串",
        "slug": "palindrome-partitioning",
        "level": "MEDIUM",
        "prompt": "枚举把字符串切成若干非空回文连续片段的所有方案。",
        "idea": "先预计算每段是否为回文；从当前位置枚举结束点，只对回文段继续递归。",
        "cost": "最坏 O(n·2ⁿ) 时间，O(n²) 额外空间，不计结果",
        "code": "class Solution:\n    def partition(self, s):\n        n = len(s)\n        pal = [[False] * n for _ in range(n)]\n        for i in reversed(range(n)):\n            for j in range(i, n):\n                pal[i][j] = s[i] == s[j] and (j - i < 2 or pal[i+1][j-1])\n        ans, path = [], []\n        def dfs(i):\n            if i == n:\n                ans.append(path[:])\n                return\n            for j in range(i, n):\n                if pal[i][j]:\n                    path.append(s[i:j+1])\n                    dfs(j + 1)\n                    path.pop()\n        dfs(0)\n        return ans\n"
      },
      {
        "id": 51,
        "title": "N 皇后",
        "slug": "n-queens",
        "level": "HARD",
        "prompt": "在 n×n 棋盘上放置 n 个互不攻击的皇后，列出所有棋盘。",
        "idea": "每行放一个，记录已用列和两类对角线编号 r−c、r+c，回溯时撤销。",
        "cost": "至多 O(n·n! + Rn²) 时间，O(n) 空间，不计 R 个结果",
        "code": "class Solution:\n    def solveNQueens(self, n):\n        cols, a, b = set(), set(), set()\n        path, ans = [], []\n        def dfs(r):\n            if r == n:\n                ans.append(['.' * c + 'Q' + '.' * (n-c-1) for c in path])\n                return\n            for c in range(n):\n                if c in cols or r-c in a or r+c in b:\n                    continue\n                cols.add(c)\n                a.add(r-c)\n                b.add(r+c)\n                path.append(c)\n                dfs(r + 1)\n                path.pop()\n                cols.remove(c)\n                a.remove(r-c)\n                b.remove(r+c)\n        dfs(0)\n        return ans\n"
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
        "prompt": "给定严格升序数组，求目标位置；若目标不在数组中，求保持有序的插入位置。",
        "idea": "二分找第一个大于等于目标的位置。所有比目标小的元素都应在插入点之前。",
        "cost": "O(log n) 时间，O(1) 空间",
        "code": "class Solution:\n    def searchInsert(self, nums, target):\n        l, r = 0, len(nums)\n        while l < r:\n            m = (l+r)//2\n            if nums[m] < target:\n                l = m+1\n            else:\n                r = m\n        return l\n"
      },
      {
        "id": 74,
        "title": "搜索二维矩阵",
        "slug": "search-a-2d-matrix",
        "level": "MEDIUM",
        "prompt": "在每行升序、下一行首元素大于上一行尾元素的矩阵中判断目标是否存在。",
        "idea": "把矩阵看成一个升序数组，下标 p 对应第 p//n 行、第 p%n 列，在虚拟数组上二分。",
        "cost": "O(log(mn)) 时间，O(1) 空间",
        "code": "class Solution:\n    def searchMatrix(self, matrix, target):\n        n = len(matrix[0])\n        l, r = 0, len(matrix)*n - 1\n        while l <= r:\n            m = (l+r)//2\n            x = matrix[m//n][m%n]\n            if x == target:\n                return True\n            if x < target:\n                l = m+1\n            else:\n                r = m-1\n        return False\n"
      },
      {
        "id": 34,
        "title": "在排序数组中查找元素的第一个和最后一个位置",
        "slug": "find-first-and-last-position-of-element-in-sorted-array",
        "level": "MEDIUM",
        "prompt": "返回目标值在有序数组中首次和末次出现的下标；找不到则返回 [−1,−1]。",
        "idea": "分别二分找第一个不小于目标和第一个大于目标的位置。后者减一就是右边界。",
        "cost": "O(log n) 时间，O(1) 空间",
        "code": "class Solution:\n    def searchRange(self, nums, target):\n        from bisect import bisect_left, bisect_right\n        left = bisect_left(nums, target)\n        if left == len(nums) or nums[left] != target:\n            return [-1, -1]\n        return [left, bisect_right(nums, target) - 1]\n"
      },
      {
        "id": 33,
        "title": "搜索旋转排序数组",
        "slug": "search-in-rotated-sorted-array",
        "level": "MEDIUM",
        "prompt": "在由无重复升序数组旋转得到的数组中搜索目标，不存在则返回 −1。",
        "idea": "中点两侧至少一半有序。检查目标是否落在那半的端点之间，决定下一轮保留哪边。",
        "cost": "O(log n) 时间，O(1) 空间",
        "code": "class Solution:\n    def search(self, nums, target):\n        l, r = 0, len(nums)-1\n        while l <= r:\n            m = (l+r)//2\n            if nums[m] == target:\n                return m\n            if nums[l] <= nums[m]:\n                if nums[l] <= target < nums[m]:\n                    r = m-1\n                else:\n                    l = m+1\n            elif nums[m] < target <= nums[r]:\n                l = m+1\n            else:\n                r = m-1\n        return -1\n"
      },
      {
        "id": 153,
        "title": "寻找旋转排序数组中的最小值",
        "slug": "find-minimum-in-rotated-sorted-array",
        "level": "MEDIUM",
        "prompt": "在元素互不相同的旋转升序数组中求最小元素。",
        "idea": "中点值大于右端值时，最小值一定在中点右边；否则最小值在左半或就是中点。",
        "cost": "O(log n) 时间，O(1) 空间",
        "code": "class Solution:\n    def findMin(self, nums):\n        l, r = 0, len(nums)-1\n        while l < r:\n            m = (l+r)//2\n            if nums[m] > nums[r]:\n                l = m+1\n            else:\n                r = m\n        return nums[l]\n"
      },
      {
        "id": 4,
        "title": "寻找两个正序数组的中位数",
        "slug": "median-of-two-sorted-arrays",
        "level": "HARD",
        "prompt": "求两个升序数组合并后的中位数，要求对数级时间。",
        "idea": "在较短数组上二分切口，另一切口由左半总长度决定。若两边的左最大值都不超过另一边的右最小值，切分正确。",
        "cost": "O(log(min(m,n)+1)) 时间，O(1) 空间",
        "code": "class Solution:\n    def findMedianSortedArrays(self, nums1, nums2):\n        a, b = nums1, nums2\n        if len(a) > len(b):\n            a, b = b, a\n        m, n = len(a), len(b)\n        l, r = 0, m\n        while l <= r:\n            i = (l+r)//2\n            j = (m+n+1)//2 - i\n            al = a[i-1] if i else float('-inf')\n            ar = a[i] if i < m else float('inf')\n            bl = b[j-1] if j else float('-inf')\n            br = b[j] if j < n else float('inf')\n            if al > br:\n                r = i-1\n            elif bl > ar:\n                l = i+1\n            elif (m+n) % 2:\n                return max(al, bl)\n            else:\n                return (max(al, bl) + min(ar, br)) / 2\n"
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
        "prompt": "判断只含三类括号的字符串是否合法匹配。",
        "idea": "左括号入栈；读到右括号必须与栈顶匹配。读取结束后栈应为空。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def isValid(self, s):\n        pair = {')':'(', ']':'[', '}':'{'}\n        stack = []\n        for c in s:\n            if c not in pair:\n                stack.append(c)\n            elif not stack or stack.pop() != pair[c]:\n                return False\n        return not stack\n"
      },
      {
        "id": 155,
        "title": "最小栈",
        "slug": "min-stack",
        "level": "MEDIUM",
        "prompt": "实现支持 push、pop、top 和常数时间取最小值的栈。",
        "idea": "每个栈元素同时保存该位置对应的前缀最小值。从栈顶取出缓存值即可。",
        "cost": "每次 O(1) 时间，O(n) 空间",
        "code": "class MinStack:\n    def __init__(self):\n        self.stack = []\n\n    def push(self, val):\n        low = min(val, self.stack[-1][1]) if self.stack else val\n        self.stack.append((val, low))\n\n    def pop(self):\n        self.stack.pop()\n\n    def top(self):\n        return self.stack[-1][0]\n\n    def getMin(self):\n        return self.stack[-1][1]\n"
      },
      {
        "id": 394,
        "title": "字符串解码",
        "slug": "decode-string",
        "level": "MEDIUM",
        "prompt": "解码 k[片段] 形式的字符串，括号可以嵌套。",
        "idea": "左方括号把此前片段和重复次数压栈；遇到右方括号时，把当前片段重复后接回外层。",
        "cost": "O(n+W) 时间，O(n+W) 空间；W 为各层展开长度的总和",
        "code": "class Solution:\n    def decodeString(self, s):\n        stack, parts, count = [], [], 0\n        for c in s:\n            if c.isdigit():\n                count = count * 10 + int(c)\n            elif c == '[':\n                stack.append((parts, count))\n                parts, count = [], 0\n            elif c == ']':\n                parent, k = stack.pop()\n                parent.append(''.join(parts) * k)\n                parts = parent\n            else:\n                parts.append(c)\n        return ''.join(parts)\n"
      },
      {
        "id": 739,
        "title": "每日温度",
        "slug": "daily-temperatures",
        "level": "MEDIUM",
        "prompt": "对每一天求首次遇到更暖天气还需等几天，若以后没有更暖的一天则为零。",
        "idea": "用栈保存尚未找到答案的日期。读到更高温度时弹出所有能确定答案的栈顶。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def dailyTemperatures(self, temperatures):\n        ans = [0] * len(temperatures)\n        stack = []\n        for i, t in enumerate(temperatures):\n            while stack and t > temperatures[stack[-1]]:\n                j = stack.pop()\n                ans[j] = i-j\n            stack.append(i)\n        return ans\n"
      },
      {
        "id": 84,
        "title": "柱状图中最大的矩形",
        "slug": "largest-rectangle-in-histogram",
        "level": "HARD",
        "prompt": "宽度均为 1 的柱状图里，求横跨连续柱子的最大矩形面积。",
        "idea": "栈保存高度不降的柱下标。遇到较矮柱时，为弹出的柱确定右边界；新栈顶给出左边界。末尾用零高度收尾。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def largestRectangleArea(self, heights):\n        stack, best = [], 0\n        for i in range(len(heights)+1):\n            h = heights[i] if i < len(heights) else 0\n            while stack and heights[stack[-1]] > h:\n                height = heights[stack.pop()]\n                left = stack[-1] if stack else -1\n                best = max(best, height * (i-left-1))\n            stack.append(i)\n        return best\n"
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
        "prompt": "求数组降序排列后第 k 个元素，重复值重复计数。",
        "idea": "随机选枢轴并原地三路划分。目标在等值区就返回，否则只继续处理目标所在的一侧。",
        "cost": "期望 O(n) 时间，最坏 O(n²)，O(1) 空间",
        "code": "class Solution:\n    def findKthLargest(self, nums, k):\n        from random import randrange\n        target = len(nums)-k\n        l, r = 0, len(nums)-1\n        while l <= r:\n            pivot = nums[randrange(l, r+1)]\n            a, i, b = l, l, r\n            while i <= b:\n                if nums[i] < pivot:\n                    nums[a], nums[i] = nums[i], nums[a]\n                    a += 1\n                    i += 1\n                elif nums[i] > pivot:\n                    nums[i], nums[b] = nums[b], nums[i]\n                    b -= 1\n                else:\n                    i += 1\n            if target < a:\n                r = a-1\n            elif target > b:\n                l = b+1\n            else:\n                return pivot\n"
      },
      {
        "id": 347,
        "title": "前 K 个高频元素",
        "slug": "top-k-frequent-elements",
        "level": "MEDIUM",
        "prompt": "返回出现频率最高的 k 个值，顺序不限。",
        "idea": "计数后把值放入频率对应的桶。倒着扫桶，收够 k 个就返回。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def topKFrequent(self, nums, k):\n        from collections import Counter\n        buckets = [[] for _ in range(len(nums)+1)]\n        for x, count in Counter(nums).items():\n            buckets[count].append(x)\n        ans = []\n        for bucket in reversed(buckets):\n            for x in bucket:\n                ans.append(x)\n                if len(ans) == k:\n                    return ans\n        return ans\n"
      },
      {
        "id": 295,
        "title": "数据流的中位数",
        "slug": "find-median-from-data-stream",
        "level": "HARD",
        "prompt": "实现一个结构，连续接收整数，并支持查询目前所有数的中位数。",
        "idea": "用大顶堆保存较小的一半、小顶堆保存较大的一半。小的一半与大的一半同长或多一个，中位数只看堆顶。",
        "cost": "插入 O(log n)，查询 O(1)，空间 O(n)",
        "code": "from heapq import heappush, heappop\n\nclass MedianFinder:\n    def __init__(self):\n        self.low, self.high = [], []\n\n    def addNum(self, num):\n        heappush(self.low, -num)\n        heappush(self.high, -heappop(self.low))\n        if len(self.high) > len(self.low):\n            heappush(self.low, -heappop(self.high))\n\n    def findMedian(self):\n        if len(self.low) > len(self.high):\n            return -self.low[0]\n        return (self.high[0] - self.low[0]) / 2\n"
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
        "prompt": "最多买卖一次股票，必须先买后卖，求最大利润。",
        "idea": "扫描时保存目前最低买价，用当前价格减它更新利润。无正利润就不交易。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def maxProfit(self, prices):\n        low, best = float('inf'), 0\n        for price in prices:\n            low = min(low, price)\n            best = max(best, price-low)\n        return best\n"
      },
      {
        "id": 55,
        "title": "跳跃游戏",
        "slug": "jump-game",
        "level": "MEDIUM",
        "prompt": "每个位置的值是可向前跳的最大步数，判断能否从首位到末位。",
        "idea": "沿可到达的位置扩展最远边界。如果下一个位置已经超过边界，就不能继续。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def canJump(self, nums):\n        far = 0\n        for i, x in enumerate(nums):\n            if i > far:\n                return False\n            far = max(far, i+x)\n            if far >= len(nums)-1:\n                return True\n        return True\n"
      },
      {
        "id": 45,
        "title": "跳跃游戏 II",
        "slug": "jump-game-ii",
        "level": "MEDIUM",
        "prompt": "每个位置给出最大跳距，已知末位可达，求从首位到末位的最少跳数。",
        "idea": "把当前步数可达的范围看成一层。扫描到本层右界时，才跳一次并将右界扩为本层所能触及的最远点。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def jump(self, nums):\n        steps = end = far = 0\n        for i in range(len(nums)-1):\n            far = max(far, i+nums[i])\n            if i == end:\n                steps += 1\n                end = far\n        return steps\n"
      },
      {
        "id": 763,
        "title": "划分字母区间",
        "slug": "partition-labels",
        "level": "MEDIUM",
        "prompt": "把字符串分成尽可能多的连续段，使每个字母只出现在同一段中，返回各段长度。",
        "idea": "先记每个字符最后出现的位置。扫到字符就扩张本段终点，到达终点时切一段。",
        "cost": "O(n) 时间，O(字母种数) 空间",
        "code": "class Solution:\n    def partitionLabels(self, s):\n        last = {c:i for i,c in enumerate(s)}\n        left = right = 0\n        ans = []\n        for i, c in enumerate(s):\n            right = max(right, last[c])\n            if i == right:\n                ans.append(i-left+1)\n                left = i+1\n        return ans\n"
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
        "prompt": "每次可上一级或两级台阶，求到达第 n 级的不同走法数。",
        "idea": "末步要么从 n−1 来，要么从 n−2 来。只需保存相邻两个状态。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def climbStairs(self, n):\n        a, b = 1, 1\n        for _ in range(n):\n            a, b = b, a+b\n        return a\n"
      },
      {
        "id": 118,
        "title": "杨辉三角",
        "slug": "pascals-triangle",
        "level": "EASY",
        "prompt": "生成杨辉三角的前 numRows 行。",
        "idea": "每行两端都是 1；中间位置等于上一行相邻两个值之和。",
        "cost": "O(n²) 时间和结果空间，O(1) 额外空间",
        "code": "class Solution:\n    def generate(self, numRows):\n        ans = []\n        for i in range(numRows):\n            row = [1] * (i+1)\n            for j in range(1, i):\n                row[j] = ans[-1][j-1] + ans[-1][j]\n            ans.append(row)\n        return ans\n"
      },
      {
        "id": 198,
        "title": "打家劫舍",
        "slug": "house-robber",
        "level": "MEDIUM",
        "prompt": "从一排房屋选出若干互不相邻的房屋，最大化所选金额。",
        "idea": "在第 i 间选择跳过，保留前 i−1 间最优值；或者选择它，把金额加到前 i−2 间最优值。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def rob(self, nums):\n        prev, best = 0, 0\n        for x in nums:\n            prev, best = best, max(best, prev+x)\n        return best\n"
      },
      {
        "id": 279,
        "title": "完全平方数",
        "slug": "perfect-squares",
        "level": "MEDIUM",
        "prompt": "把正整数 n 表示为若干完全平方数之和，求最少项数。",
        "idea": "按金额递增算最优值。以某个平方数为最后一项，就能从更小金额的状态转移。",
        "cost": "O(n√n) 时间，O(n) 空间",
        "code": "class Solution:\n    def numSquares(self, n):\n        from math import isqrt\n        squares = [i*i for i in range(1, isqrt(n)+1)]\n        dp = [0] + [n] * n\n        for x in range(1, n+1):\n            for a in squares:\n                if a > x:\n                    break\n                dp[x] = min(dp[x], dp[x-a]+1)\n        return dp[n]\n"
      },
      {
        "id": 322,
        "title": "零钱兑换",
        "slug": "coin-change",
        "level": "MEDIUM",
        "prompt": "给定若干可无限使用的硬币面额，求凑出金额的最少枚数；不可达返回 −1。",
        "idea": "设 dp[x] 是金额 x 的最小枚数。尝试每种硬币作为最后一枚，从 dp[x−coin] 加一。",
        "cost": "O(A·C) 时间，O(A) 空间；A 为金额，C 为面额数",
        "code": "class Solution:\n    def coinChange(self, coins, amount):\n        bad = amount+1\n        dp = [0] + [bad] * amount\n        for coin in coins:\n            for x in range(coin, amount+1):\n                dp[x] = min(dp[x], dp[x-coin]+1)\n        return dp[amount] if dp[amount] != bad else -1\n"
      },
      {
        "id": 139,
        "title": "单词拆分",
        "slug": "word-break",
        "level": "MEDIUM",
        "prompt": "判断字符串能否切成若干词典里的单词；词典中的词可以重复使用。",
        "idea": "把可达前缀当成切分起点，用 startswith 检查从该处能接哪些词，并标记新的可达前缀。",
        "cost": "O(n·词典总字符数) 时间，O(n) 空间",
        "code": "class Solution:\n    def wordBreak(self, s, wordDict):\n        ok = [True] + [False] * len(s)\n        for i in range(len(s)):\n            if ok[i]:\n                for word in wordDict:\n                    if s.startswith(word, i):\n                        ok[i+len(word)] = True\n        return ok[-1]\n"
      },
      {
        "id": 300,
        "title": "最长递增子序列",
        "slug": "longest-increasing-subsequence",
        "level": "MEDIUM",
        "prompt": "求严格递增子序列的最长长度，不要求元素相邻。",
        "idea": "tails[i] 是长度 i+1 的递增子序列可达到的最小尾值。二分替换第一个不小于 x 的位置，否则扩展。",
        "cost": "O(n log n) 时间，O(n) 空间",
        "code": "class Solution:\n    def lengthOfLIS(self, nums):\n        from bisect import bisect_left\n        tails = []\n        for x in nums:\n            i = bisect_left(tails, x)\n            if i == len(tails):\n                tails.append(x)\n            else:\n                tails[i] = x\n        return len(tails)\n"
      },
      {
        "id": 152,
        "title": "乘积最大子数组",
        "slug": "maximum-product-subarray",
        "level": "MEDIUM",
        "prompt": "求非空连续子数组的最大乘积。",
        "idea": "同时保留以当前位置结束的最大和最小乘积；乘负数会交换大小，再和从当前位置单独开始比较。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def maxProduct(self, nums):\n        low = high = best = nums[0]\n        for i in range(1, len(nums)):\n            x = nums[i]\n            a, b = low*x, high*x\n            low, high = min(x,a,b), max(x,a,b)\n            best = max(best, high)\n        return best\n"
      },
      {
        "id": 416,
        "title": "分割等和子集",
        "slug": "partition-equal-subset-sum",
        "level": "MEDIUM",
        "prompt": "判断正整数数组能否分成两个元素和相等的子集。",
        "idea": "总和为奇数直接失败。否则把问题化为找总和的一半，用倒序更新确保每个值只使用一次。",
        "cost": "O(nS) 时间，O(S) 空间；S 为总和的一半",
        "code": "class Solution:\n    def canPartition(self, nums):\n        total = sum(nums)\n        if total % 2:\n            return False\n        target = total//2\n        dp = [True] + [False] * target\n        for x in nums:\n            for j in range(target, x-1, -1):\n                dp[j] = dp[j] or dp[j-x]\n            if dp[target]:\n                return True\n        return dp[target]\n"
      },
      {
        "id": 32,
        "title": "最长有效括号",
        "slug": "longest-valid-parentheses",
        "level": "HARD",
        "prompt": "求仅含圆括号的字符串中最长合法连续片段的长度。",
        "idea": "dp[i] 记以位置 i 的右括号结束的合法长度。跳过紧贴它之前的合法段，再找能和它配对的左括号，配上后也可连接更前一段。",
        "cost": "O(n) 时间，O(n) 空间",
        "code": "class Solution:\n    def longestValidParentheses(self, s):\n        dp = [0] * len(s)\n        best = 0\n        for i in range(1, len(s)):\n            if s[i] == ')':\n                j = i - dp[i-1] - 1\n                if j >= 0 and s[j] == '(':\n                    dp[i] = dp[i-1] + 2 + (dp[j-1] if j else 0)\n                    best = max(best, dp[i])\n        return best\n"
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
        "prompt": "在 m×n 网格中从左上走到右下，每步只向右或向下，求走法数。",
        "idea": "到一个格子的走法数等于它上方和左方的走法数。用一行数组滚动更新。",
        "cost": "O(mn) 时间，O(min(m,n)) 空间",
        "code": "class Solution:\n    def uniquePaths(self, m, n):\n        if n > m:\n            m, n = n, m\n        dp = [1] * n\n        for _ in range(1, m):\n            for j in range(1, n):\n                dp[j] += dp[j-1]\n        return dp[-1]\n"
      },
      {
        "id": 64,
        "title": "最小路径和",
        "slug": "minimum-path-sum",
        "level": "MEDIUM",
        "prompt": "每步只能向右或向下，求从网格左上到右下的最小格子值之和。",
        "idea": "当前最小值等于本格值加上左方和上方较小的累计值。用无穷大忽略边界之外的格子。",
        "cost": "O(mn) 时间，O(n) 空间",
        "code": "class Solution:\n    def minPathSum(self, grid):\n        n = len(grid[0])\n        dp = [float('inf')] * (n+1)\n        dp[1] = 0\n        for row in grid:\n            for j, x in enumerate(row, 1):\n                dp[j] = x + min(dp[j], dp[j-1])\n        return dp[-1]\n"
      },
      {
        "id": 5,
        "title": "最长回文子串",
        "slug": "longest-palindromic-substring",
        "level": "MEDIUM",
        "prompt": "返回字符串中最长的回文连续片段。",
        "idea": "每个回文都有一个中心。枚举单字符和相邻字符之间两种中心，向外扩到无法匹配。",
        "cost": "O(n²) 时间，O(1) 空间，不计返回字符串",
        "code": "class Solution:\n    def longestPalindrome(self, s):\n        start = length = 0\n        for center in range(2*len(s)-1):\n            l, r = center//2, (center+1)//2\n            while l >= 0 and r < len(s) and s[l] == s[r]:\n                if r-l+1 > length:\n                    start, length = l, r-l+1\n                l -= 1\n                r += 1\n        return s[start:start+length]\n"
      },
      {
        "id": 1143,
        "title": "最长公共子序列",
        "slug": "longest-common-subsequence",
        "level": "MEDIUM",
        "prompt": "求两个字符串的最长公共子序列长度，子序列可以跳过字符但保持顺序。",
        "idea": "两个前缀的末字符相同时，从对角状态加一；否则取去掉其中一个末字符的两个状态的较大值。",
        "cost": "O(mn) 时间，O(min(m,n)) 空间",
        "code": "class Solution:\n    def longestCommonSubsequence(self, text1, text2):\n        if len(text1) < len(text2):\n            text1, text2 = text2, text1\n        dp = [0] * (len(text2)+1)\n        for a in text1:\n            diag = 0\n            for j, b in enumerate(text2, 1):\n                above = dp[j]\n                dp[j] = diag+1 if a == b else max(dp[j-1], above)\n                diag = above\n        return dp[-1]\n"
      },
      {
        "id": 72,
        "title": "编辑距离",
        "slug": "edit-distance",
        "level": "MEDIUM",
        "prompt": "把一个字符串变成另一个，求最少插入、删除或替换次数。",
        "idea": "按两个前缀做动态规划。末字符相同则沿用对角状态，否则取插入、删除、替换前的三个状态中最小者加一。",
        "cost": "O(mn) 时间，O(min(m,n)) 空间",
        "code": "class Solution:\n    def minDistance(self, word1, word2):\n        if len(word1) < len(word2):\n            word1, word2 = word2, word1\n        dp = list(range(len(word2)+1))\n        for i, a in enumerate(word1, 1):\n            diag, dp[0] = dp[0], i\n            for j, b in enumerate(word2, 1):\n                above = dp[j]\n                dp[j] = diag if a == b else 1 + min(diag, above, dp[j-1])\n                diag = above\n        return dp[-1]\n"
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
        "prompt": "数组中恰有一个数只出现一次，其余数字各出现两次；找出单独的数。",
        "idea": "异或满足相同数相消、与零不变。把全部数异或起来就剩唯一的数。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def singleNumber(self, nums):\n        ans = 0\n        for x in nums:\n            ans ^= x\n        return ans\n"
      },
      {
        "id": 169,
        "title": "多数元素",
        "slug": "majority-element",
        "level": "EASY",
        "prompt": "找出出现次数严格超过一半的值，题设保证存在。",
        "idea": "用投票抵消成对的不同值。候选票数归零就换候选；多数值无法被所有其他值抵消。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def majorityElement(self, nums):\n        candidate, count = None, 0\n        for x in nums:\n            if count == 0:\n                candidate = x\n            count += 1 if x == candidate else -1\n        return candidate\n"
      },
      {
        "id": 75,
        "title": "颜色分类",
        "slug": "sort-colors",
        "level": "MEDIUM",
        "prompt": "把只含 0、1、2 的数组原地分成连续的 0 段、1 段和 2 段。",
        "idea": "维护左侧 0 区和右侧 2 区。与右端交换得到的新值还未检查，所以交换 2 时不移动扫描指针。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def sortColors(self, nums):\n        l, i, r = 0, 0, len(nums)-1\n        while i <= r:\n            if nums[i] == 0:\n                nums[l], nums[i] = nums[i], nums[l]\n                l += 1\n                i += 1\n            elif nums[i] == 2:\n                nums[r], nums[i] = nums[i], nums[r]\n                r -= 1\n            else:\n                i += 1\n"
      },
      {
        "id": 31,
        "title": "下一个排列",
        "slug": "next-permutation",
        "level": "MEDIUM",
        "prompt": "原地把排列改成字典序紧接着的下一种排列；若已最大则回到最小排列。",
        "idea": "找最右侧能增大的位置，与右侧最小的更大数字交换，再反转右侧降序后缀，使增幅最小。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def nextPermutation(self, nums):\n        i = len(nums)-2\n        while i >= 0 and nums[i] >= nums[i+1]:\n            i -= 1\n        if i >= 0:\n            j = len(nums)-1\n            while nums[j] <= nums[i]:\n                j -= 1\n            nums[i], nums[j] = nums[j], nums[i]\n        l, r = i+1, len(nums)-1\n        while l < r:\n            nums[l], nums[r] = nums[r], nums[l]\n            l += 1\n            r -= 1\n"
      },
      {
        "id": 287,
        "title": "寻找重复数",
        "slug": "find-the-duplicate-number",
        "level": "MEDIUM",
        "prompt": "长度 n+1 的数组只含 1 到 n，恰有一个值重复。不能修改数组，用常量空间找重复值。",
        "idea": "把下标到 nums[下标] 看成链表指针。从 0 进入的环在重复值处有两个前驱。用快慢指针定位环入口。",
        "cost": "O(n) 时间，O(1) 空间",
        "code": "class Solution:\n    def findDuplicate(self, nums):\n        slow = fast = 0\n        while True:\n            slow = nums[slow]\n            fast = nums[nums[fast]]\n            if slow == fast:\n                break\n        entry = 0\n        while entry != slow:\n            entry, slow = nums[entry], nums[slow]\n        return entry\n"
      }
    ]
  }
];
