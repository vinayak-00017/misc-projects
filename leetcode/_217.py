class Solution:
    def containsDuplicate(self, nums: List[int]) -> bool:
        n = len(nums)
        for x in range(n-1):
            for y in range(x+1, n):
               if nums[y] == nums[x]:
                   return True
        return False                