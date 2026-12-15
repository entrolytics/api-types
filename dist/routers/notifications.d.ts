/**
 * The caller's in-app notifications. Every statement is filtered by the authenticated user's id
 * (`ctx.auth.user.id`), never by an id from the input alone: another user's notification is
 * reported as not found, exactly like one that does not exist.
 */
export declare const notificationsRouter: import("@trpc/server").TRPCBuiltRouter<{
    ctx: {
        auth: import("../middleware/auth.js").AuthContext | null;
        req: import("fastify").FastifyRequest<import("fastify").RouteGenericInterface, import("fastify").RawServerDefault, import("node:http").IncomingMessage, import("fastify").FastifySchema, import("fastify").FastifyTypeProviderDefault, unknown, import("fastify").FastifyBaseLogger, import("fastify/types/type-provider.js").ResolveFastifyRequestType<import("fastify").FastifyTypeProviderDefault, import("fastify").FastifySchema, import("fastify").RouteGenericInterface>>;
        res: import("fastify").FastifyReply<import("fastify").RouteGenericInterface, import("fastify").RawServerDefault, import("node:http").IncomingMessage, import("node:http").ServerResponse<import("node:http").IncomingMessage>, unknown, import("fastify").FastifySchema, import("fastify").FastifyTypeProviderDefault, unknown>;
    };
    meta: object;
    errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    transformer: true;
}, import("@trpc/server").TRPCDecorateCreateRouterOptions<{
    /** Newest first, a page at a time, with the unread total for the bell */
    list: import("@trpc/server").TRPCQueryProcedure<{
        input: {
            cursor?: {
                createdAt: Date;
                id: string;
            } | null | undefined;
            limit?: number | undefined;
        } | undefined;
        output: {
            items: {
                body: string | null;
                createdAt: Date;
                href: string | null;
                id: string;
                readAt: Date | null;
                title: string;
                type: "export_failed" | "export_ready" | "org_member_joined" | "usage_alert";
            }[];
            nextCursor: {
                createdAt: Date;
                id: string;
            } | null;
            unreadCount: number;
        };
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    }>;
    /** How many of the caller's notifications are unread */
    unreadCount: import("@trpc/server").TRPCQueryProcedure<{
        input: void;
        output: {
            count: number;
        };
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    }>;
    /** Mark one notification read; marking a read one again keeps its first read time */
    markRead: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            id: string;
        };
        output: {
            id: string;
            readAt: Date | null;
        };
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    }>;
    /** Mark every unread notification of the caller read */
    markAllRead: import("@trpc/server").TRPCMutationProcedure<{
        input: void;
        output: {
            updated: number;
        };
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    }>;
    /** Delete one notification */
    remove: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            id: string;
        };
        output: {
            success: boolean;
        };
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    }>;
}>>;
//# sourceMappingURL=notifications.d.ts.map