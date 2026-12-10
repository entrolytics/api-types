import { z } from 'zod';
export declare const listUsersInput: z.ZodObject<{
    orderBy: z.ZodOptional<z.ZodEnum<{
        createdAt: "createdAt";
        displayName: "displayName";
        email: "email";
        firstName: "firstName";
        id: "id";
        lastName: "lastName";
        role: "role";
        updatedAt: "updatedAt";
    }>>;
    page: z.ZodOptional<z.ZodNumber>;
    pageSize: z.ZodOptional<z.ZodNumber>;
    plan: z.ZodOptional<z.ZodString>;
    role: z.ZodOptional<z.ZodEnum<{
        admin: "admin";
        user: "user";
        "view-only": "view-only";
    }>>;
    search: z.ZodOptional<z.ZodString>;
    sortDescending: z.ZodOptional<z.ZodBoolean>;
    status: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/**
 * Only what is stored. displayName, imageUrl, locale and timezone are refused: the display name
 * derives from the names and the image comes from sign-in. Names must be non-empty, as REST always
 * required; tRPC used to accept an empty string.
 */
export declare const updateProfileInput: z.ZodObject<{
    firstName: z.ZodOptional<z.ZodString>;
    lastName: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export declare const updatePreferencesInput: z.ZodObject<{
    emailProductUpdates: z.ZodOptional<z.ZodBoolean>;
    emailUsageAlerts: z.ZodOptional<z.ZodBoolean>;
    emailWeeklyReports: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
/** Users Router Handles user profile and preferences */
export declare const usersRouter: import("@trpc/server").TRPCBuiltRouter<{
    ctx: {
        auth: import("../middleware/auth.js").AuthContext | null;
        req: import("fastify").FastifyRequest<import("fastify").RouteGenericInterface, import("fastify").RawServerDefault, import("node:http").IncomingMessage, import("fastify").FastifySchema, import("fastify").FastifyTypeProviderDefault, unknown, import("fastify").FastifyBaseLogger, import("fastify/types/type-provider.js").ResolveFastifyRequestType<import("fastify").FastifyTypeProviderDefault, import("fastify").FastifySchema, import("fastify").RouteGenericInterface>>;
        res: import("fastify").FastifyReply<import("fastify").RouteGenericInterface, import("fastify").RawServerDefault, import("node:http").IncomingMessage, import("node:http").ServerResponse<import("node:http").IncomingMessage>, unknown, import("fastify").FastifySchema, import("fastify").FastifyTypeProviderDefault, unknown>;
    };
    meta: object;
    errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    transformer: true;
}, import("@trpc/server").TRPCDecorateCreateRouterOptions<{
    /** List users (admin only) */
    list: import("@trpc/server").TRPCQueryProcedure<{
        input: {
            orderBy?: "createdAt" | "displayName" | "email" | "firstName" | "id" | "lastName" | "role" | "updatedAt" | undefined;
            page?: number | undefined;
            pageSize?: number | undefined;
            plan?: string | undefined;
            role?: "admin" | "user" | "view-only" | undefined;
            search?: string | undefined;
            sortDescending?: boolean | undefined;
            status?: string | undefined;
        };
        output: {
            count: number;
            data: {
                clerkId: string;
                createdAt: Date;
                displayName: string | null;
                email: string;
                firstName: string | null;
                id: string;
                imageUrl: string | null;
                lastName: string | null;
                planId: string | null;
                planStatus: string | null;
                role: string;
                stripeCustomerId: string | null;
                updatedAt: Date;
                websiteCount: number;
            }[];
            orderBy: "createdAt" | "displayName" | "email" | "firstName" | "id" | "lastName" | "role" | "updatedAt";
            page: number;
            pageSize: number;
            search: string | undefined;
        };
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    }>;
    /** Get current user profile with entitlements */
    me: import("@trpc/server").TRPCQueryProcedure<{
        input: void;
        output: {
            clerkUserId: string;
            features: {
                funnels: boolean;
                attribution: boolean;
                revenue: boolean;
                customDashboards: boolean;
                abAnalytics: boolean;
                emailReports: boolean;
                apiAccess: boolean;
                cliAccess: boolean;
                sso?: boolean;
                auditLogs?: boolean;
                prioritySupport?: boolean;
                selfHosted?: boolean;
            };
            grant: string[];
            limits: {
                pageviews: number;
                websites: number;
                retentionDays: number;
                seats: number;
            };
            orgId: string | null | undefined;
            plan: {
                id: "business" | "enterprise" | "free" | "pro";
                name: string;
                status: "active" | "canceled" | "past_due" | "paused" | "trialing";
            };
            usage: {
                pageviews: number;
                websites: number;
                periodStart: Date;
                periodEnd: Date;
            };
            user: import("../middleware/auth.js").AuthUser;
            trial?: {
                isTrialing: boolean;
                trialEnd: Date | null;
            } | undefined;
            subscription?: {
                cancelAtPeriodEnd: boolean;
                currentPeriodEnd: Date | null;
                stripeSubscriptionId: string | null;
            } | undefined;
        };
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    }>;
    /** Update user profile */
    updateProfile: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            firstName?: string | undefined;
            lastName?: string | undefined;
        };
        output: {
            id: string;
            clerkId: string;
            email: string;
            name: string | null;
            displayName: string | null;
            firstName: string | null;
            lastName: string | null;
            avatarUrl: string | null;
            imageUrl: string | null;
            role: string;
            bannedAt: Date | null;
            onboardingCompleted: string | null;
            onboardingCompletedAt: Date | null;
            onboardingStep: string | null;
            onboardingSkipped: string | null;
            companySize: string | null;
            industry: string | null;
            useCase: string | null;
            referralSource: string | null;
            emailWeeklyReports: boolean | null;
            emailUsageAlerts: boolean | null;
            emailProductUpdates: boolean | null;
            createdAt: Date;
            updatedAt: Date;
        };
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    }>;
    /** Get email preferences */
    preferences: import("@trpc/server").TRPCQueryProcedure<{
        input: void;
        output: {
            emailWeeklyReports: boolean;
            emailUsageAlerts: boolean;
            emailProductUpdates: boolean;
        };
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    }>;
    /** Update email preferences */
    updatePreferences: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            emailProductUpdates?: boolean | undefined;
            emailUsageAlerts?: boolean | undefined;
            emailWeeklyReports?: boolean | undefined;
        };
        output: {
            id: string;
            clerkId: string;
            email: string;
            name: string | null;
            displayName: string | null;
            firstName: string | null;
            lastName: string | null;
            avatarUrl: string | null;
            imageUrl: string | null;
            role: string;
            bannedAt: Date | null;
            onboardingCompleted: string | null;
            onboardingCompletedAt: Date | null;
            onboardingStep: string | null;
            onboardingSkipped: string | null;
            companySize: string | null;
            industry: string | null;
            useCase: string | null;
            referralSource: string | null;
            emailWeeklyReports: boolean | null;
            emailUsageAlerts: boolean | null;
            emailProductUpdates: boolean | null;
            createdAt: Date;
            updatedAt: Date;
        };
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    }>;
    /** Delete user account */
    delete: import("@trpc/server").TRPCMutationProcedure<{
        input: void;
        output: {
            success: boolean;
        };
        meta: object;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    }>;
}>>;
//# sourceMappingURL=users.d.ts.map