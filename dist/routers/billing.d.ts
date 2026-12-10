import { z } from 'zod';
/** Whose billing to read: an organization, or by default the caller's active one. */
export declare const billingOwnerInput: z.ZodObject<{
    orgId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strip>;
export declare const checkoutInput: z.ZodObject<{
    cancelUrl: z.ZodURL;
    orgId: z.ZodOptional<z.ZodUUID>;
    planId: z.ZodEnum<{
        business: "business";
        enterprise: "enterprise";
        free: "free";
        pro: "pro";
    }>;
    successUrl: z.ZodURL;
}, z.core.$strip>;
export declare const portalInput: z.ZodObject<{
    orgId: z.ZodOptional<z.ZodUUID>;
    returnUrl: z.ZodURL;
}, z.core.$strip>;
/**
 * Billing Router Handles billing, usage, and Stripe integration.
 *
 * Without an explicit `orgId`, the caller's active organization is billed, as in the dashboard;
 * with none active, the personal account.
 */
export declare const billingRouter: import("@trpc/server").TRPCBuiltRouter<{
    ctx: {
        auth: import("../middleware/auth.js").AuthContext | null;
        req: import("fastify").FastifyRequest<import("fastify").RouteGenericInterface, import("fastify").RawServerDefault, import("node:http").IncomingMessage, import("fastify").FastifySchema, import("fastify").FastifyTypeProviderDefault, unknown, import("fastify").FastifyBaseLogger, import("fastify/types/type-provider.js").ResolveFastifyRequestType<import("fastify").FastifyTypeProviderDefault, import("fastify").FastifySchema, import("fastify").RouteGenericInterface>>;
        res: import("fastify").FastifyReply<import("fastify").RouteGenericInterface, import("fastify").RawServerDefault, import("node:http").IncomingMessage, import("node:http").ServerResponse<import("node:http").IncomingMessage>, unknown, import("fastify").FastifySchema, import("fastify").FastifyTypeProviderDefault, unknown>;
    };
    meta: object;
    errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    transformer: true;
}, import("@trpc/server").TRPCDecorateCreateRouterOptions<{
    /** Get current usage */
    usage: import("@trpc/server").TRPCBuiltRouter<{
        ctx: {
            auth: import("../middleware/auth.js").AuthContext | null;
            req: import("fastify").FastifyRequest<import("fastify").RouteGenericInterface, import("fastify").RawServerDefault, import("node:http").IncomingMessage, import("fastify").FastifySchema, import("fastify").FastifyTypeProviderDefault, unknown, import("fastify").FastifyBaseLogger, import("fastify/types/type-provider.js").ResolveFastifyRequestType<import("fastify").FastifyTypeProviderDefault, import("fastify").FastifySchema, import("fastify").RouteGenericInterface>>;
            res: import("fastify").FastifyReply<import("fastify").RouteGenericInterface, import("fastify").RawServerDefault, import("node:http").IncomingMessage, import("node:http").ServerResponse<import("node:http").IncomingMessage>, unknown, import("fastify").FastifySchema, import("fastify").FastifyTypeProviderDefault, unknown>;
        };
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
        transformer: true;
    }, import("@trpc/server").TRPCDecorateCreateRouterOptions<{
        get: import("@trpc/server").TRPCQueryProcedure<{
            input: {
                orgId?: string | undefined;
            };
            output: {
                alertLevelSent: number;
                createdAt: Date;
                customEvents: number | null;
                eventsCount: number | null;
                id: string;
                linkClicks: number | null;
                orgId: string | null;
                pageviews: number | null;
                periodEnd: Date;
                periodStart: Date;
                pixelFires: number | null;
                userId: string | null;
                teamMembersCount: number;
                websitesCount: number;
            } | {
                customEvents: number;
                eventsCount: number;
                linkClicks: number;
                pageviews: number;
                periodEnd: Date;
                periodStart: Date;
                pixelFires: number;
                teamMembersCount: number;
                websitesCount: number;
            };
            meta: object;
            errorShape: import("@trpc/server").TRPCDefaultErrorShape;
        }>;
    }>>;
    /** Subscription management */
    subscription: import("@trpc/server").TRPCBuiltRouter<{
        ctx: {
            auth: import("../middleware/auth.js").AuthContext | null;
            req: import("fastify").FastifyRequest<import("fastify").RouteGenericInterface, import("fastify").RawServerDefault, import("node:http").IncomingMessage, import("fastify").FastifySchema, import("fastify").FastifyTypeProviderDefault, unknown, import("fastify").FastifyBaseLogger, import("fastify/types/type-provider.js").ResolveFastifyRequestType<import("fastify").FastifyTypeProviderDefault, import("fastify").FastifySchema, import("fastify").RouteGenericInterface>>;
            res: import("fastify").FastifyReply<import("fastify").RouteGenericInterface, import("fastify").RawServerDefault, import("node:http").IncomingMessage, import("node:http").ServerResponse<import("node:http").IncomingMessage>, unknown, import("fastify").FastifySchema, import("fastify").FastifyTypeProviderDefault, unknown>;
        };
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
        transformer: true;
    }, import("@trpc/server").TRPCDecorateCreateRouterOptions<{
        get: import("@trpc/server").TRPCQueryProcedure<{
            input: {
                orgId?: string | undefined;
            };
            output: {
                id: string;
                orgId: string | null;
                userId: string | null;
                stripeSubscriptionId: string | null;
                stripeCustomerId: string | null;
                stripePriceId: string | null;
                planId: "business" | "enterprise" | "free" | "pro";
                status: "active" | "canceled" | "past_due" | "trialing";
                cancelAtPeriodEnd: boolean | null;
                eventsLimit: number;
                websitesLimit: number;
                teamMembersLimit: number;
                lastStripeEventAt: Date | null;
                currentPeriodStart: Date | null;
                currentPeriodEnd: Date | null;
                cancelAt: Date | null;
                trialStart: Date | null;
                trialEnd: Date | null;
                createdAt: Date;
                updatedAt: Date;
            } | null;
            meta: object;
            errorShape: import("@trpc/server").TRPCDefaultErrorShape;
        }>;
    }>>;
    /** Stripe checkout */
    checkout: import("@trpc/server").TRPCBuiltRouter<{
        ctx: {
            auth: import("../middleware/auth.js").AuthContext | null;
            req: import("fastify").FastifyRequest<import("fastify").RouteGenericInterface, import("fastify").RawServerDefault, import("node:http").IncomingMessage, import("fastify").FastifySchema, import("fastify").FastifyTypeProviderDefault, unknown, import("fastify").FastifyBaseLogger, import("fastify/types/type-provider.js").ResolveFastifyRequestType<import("fastify").FastifyTypeProviderDefault, import("fastify").FastifySchema, import("fastify").RouteGenericInterface>>;
            res: import("fastify").FastifyReply<import("fastify").RouteGenericInterface, import("fastify").RawServerDefault, import("node:http").IncomingMessage, import("node:http").ServerResponse<import("node:http").IncomingMessage>, unknown, import("fastify").FastifySchema, import("fastify").FastifyTypeProviderDefault, unknown>;
        };
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
        transformer: true;
    }, import("@trpc/server").TRPCDecorateCreateRouterOptions<{
        create: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                cancelUrl: string;
                orgId?: string | undefined;
                planId: "business" | "enterprise" | "free" | "pro";
                successUrl: string;
            };
            output: {
                sessionId: string;
                url: string | null;
            };
            meta: object;
            errorShape: import("@trpc/server").TRPCDefaultErrorShape;
        }>;
    }>>;
    /** Stripe customer portal */
    portal: import("@trpc/server").TRPCBuiltRouter<{
        ctx: {
            auth: import("../middleware/auth.js").AuthContext | null;
            req: import("fastify").FastifyRequest<import("fastify").RouteGenericInterface, import("fastify").RawServerDefault, import("node:http").IncomingMessage, import("fastify").FastifySchema, import("fastify").FastifyTypeProviderDefault, unknown, import("fastify").FastifyBaseLogger, import("fastify/types/type-provider.js").ResolveFastifyRequestType<import("fastify").FastifyTypeProviderDefault, import("fastify").FastifySchema, import("fastify").RouteGenericInterface>>;
            res: import("fastify").FastifyReply<import("fastify").RouteGenericInterface, import("fastify").RawServerDefault, import("node:http").IncomingMessage, import("node:http").ServerResponse<import("node:http").IncomingMessage>, unknown, import("fastify").FastifySchema, import("fastify").FastifyTypeProviderDefault, unknown>;
        };
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
        transformer: true;
    }, import("@trpc/server").TRPCDecorateCreateRouterOptions<{
        create: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                orgId?: string | undefined;
                returnUrl: string;
            };
            output: {
                url: string;
            };
            meta: object;
            errorShape: import("@trpc/server").TRPCDefaultErrorShape;
        }>;
    }>>;
}>>;
//# sourceMappingURL=billing.d.ts.map