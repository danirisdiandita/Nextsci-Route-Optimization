import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'
import { AdminExistsError, createFirstAdmin } from '@/features/auth/api'
import { authMessages } from '@/features/auth/messages'
import { useMessages } from '@/hooks/useMessages'
import { queryKeys } from '@/lib/queryKeys'

export function useCreateFirstAdmin() {
  const queryClient = useQueryClient()
  const router = useRouter()
  const t = useMessages(authMessages).errors
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) => createFirstAdmin(email, password, t),
    // Rerunning the route guards sends the new admin on into the dashboard, signed in.
    onSuccess: (signedIn) => {
      queryClient.setQueryData(queryKeys.session, signedIn)
      queryClient.setQueryData(queryKeys.firstAdmin, false)
      return router.invalidate()
    },
    // Someone else became the admin first, so the guards send this visitor to sign-in.
    onError: (error) => {
      if (!(error instanceof AdminExistsError)) return
      queryClient.setQueryData(queryKeys.firstAdmin, false)
      return router.invalidate()
    },
  })
}
